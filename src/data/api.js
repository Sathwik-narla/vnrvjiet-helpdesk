// ============================================================
//  api.js — Simple & Reliable approach
//
//  Strategy: NO tool calling at all.
//  1. Always search Tavily for live web results
//  2. Combine with collegeData knowledge
//  3. Send both to Groq for one clean answer
//
//  This avoids all tool-calling failures completely.
// ============================================================

import { COLLEGE_SYSTEM_PROMPT } from "./collegeData";



const GROQ_URL   = "https://api.groq.com/openai/v1/chat/completions";
const TAVILY_URL = "https://api.tavily.com/search";
const MODEL      = "llama-3.3-70b-versatile";

// ── Search Tavily for live web results ──────────────────────
async function searchWeb(question) {
  const tavilyKey = process.env.REACT_APP_TAVILY_KEY;
  if (!tavilyKey) return "";

  try {
    const res = await fetch(TAVILY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tavilyKey}`,
      },
      body: JSON.stringify({
        query: `VNRVJIET ${question}`,
        max_results: 3,
        search_depth: "basic",
        include_answer: true,
      }),
    });

    if (!res.ok) return "";

    const data = await res.json();
    let results = "";

    if (data.answer) {
      results += `Web Answer: ${data.answer}\n\n`;
    }

    if (data.results?.length > 0) {
      results += "Web Sources:\n";
      data.results.slice(0, 3).forEach((r, i) => {
        results += `${i + 1}. ${r.title}\n${r.content?.slice(0, 300)}\n\n`;
      });
    }

    return results;
  } catch (e) {
    console.error("Tavily error:", e);
    return "";
  }
}

// ── Main AI Function ────────────────────────────────────────
export async function sendToAI(messages) {
  const groqKey = process.env.REACT_APP_GROQ_KEY;
  if (!groqKey) throw new Error("Add REACT_APP_GROQ_KEY to your .env file.");

  // Get the latest user question
  const lastUserMessage = [...messages]
    .reverse()
    .find((m) => m.role === "user");
  const userQuestion = lastUserMessage?.content || "";

  // Always search the web for live info
  const webResults = await searchWeb(userQuestion);

  // Build system prompt — combine college data + live web results
  const fullSystemPrompt = `
${COLLEGE_SYSTEM_PROMPT}

${webResults ? `LIVE WEB SEARCH RESULTS (use this for latest info):
${webResults}` : ""}

Instructions:
- Use the college data above as your primary source
- Use web search results for anything not in college data
- If info is found in web results, summarize it clearly
- If nothing found anywhere, say: "Please contact 040-23044364 or postbox@vnrvjiet.ac.in"
- Always be warm, helpful and use bullet points for lists
- Never show raw search results — always summarize nicely
`.trim();

  // Only keep last 4 messages to stay within token limits
  const recentMessages = messages.slice(-4);

  const groqMessages = [
    { role: "system", content: fullSystemPrompt },
    ...recentMessages.map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: m.content,
    })),
  ];

  // Single clean API call — no tools, no complexity
  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${groqKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: groqMessages,
      max_tokens: 700,
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Groq error: ${res.status}`);
  }

  const data = await res.json();
  return (
    data?.choices?.[0]?.message?.content ||
    "Sorry, couldn't get a response. Please try again."
  );
}
