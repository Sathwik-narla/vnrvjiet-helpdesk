## Setup

1. Clone the repo
   git clone https://github.com/Sathwik-narla/vnrvjiet-helpdesk.git

2. Install dependencies
   npm install

3. Create a .env file in the root folder and add:
   REACT_APP_GROQ_KEY=your-groq-key-here
   REACT_APP_TAVILY_KEY=your-tavily-key-here

4. Start the app
   npm start


# VNRVJIET Digital Help Desk v2.0 🎓
### AI-Powered Assistant — Real Data from vnrvjiet.ac.in

---

## 📁 Project Structure

```
vnrvjiet-helpdesk/
├── public/
│   └── index.html                 ← Browser entry point (Google Fonts loaded here)
├── src/
│   ├── index.js                   ← React DOM entry
│   ├── App.js                     ← Root component — tab routing (Chat / FAQ)
│   │
│   ├── components/
│   │   ├── Header.js              ← Top bar: logo, title, NAAC badge, AI status
│   │   ├── ChatTab.js             ← Full AI chatbot: input, bubbles, chips, typing dots
│   │   └── FaqTab.js              ← Stats grid, fee table, FAQ cards, contact section
│   │
│   ├── data/
│   │   ├── collegeData.js         ← ⭐ ALL real VNRVJIET data (update here!)
│   │   │                             • COLLEGE_SYSTEM_PROMPT (AI knowledge base)
│   │   │                             • FAQ_LIST, STATS, FEE_TABLE, CONTACT_INFO
│   │   └── api.js                 ← Claude AI API call logic
│   │
│   └── styles/
│       ├── global.css             ← CSS variables, animations, scrollbar
│       ├── App.css                ← Layout wrapper, tab bar, footer
│       ├── Header.css             ← Header styles
│       ├── ChatTab.css            ← Chat UI styles
│       └── FaqTab.css             ← FAQ page styles
│
├── package.json                   ← Dependencies
└── README.md                      ← This file
```

---

## 🚀 How to Run (Step by Step)

### Step 1 — Install Node.js
Download from https://nodejs.org (choose the LTS version)

### Step 2 — Open in VS Code
```bash
# Extract the ZIP, then:
cd vnrvjiet-helpdesk
code .
```

### Step 3 — Install dependencies
Open VS Code terminal (`Ctrl + backtick`) and run:
```bash
npm install
```
This downloads React, Bootstrap, and all required packages.

### Step 4 — Start the app
```bash
npm start
```
Opens at **http://localhost:3000** automatically ✅

---

## ✏️ How to Update College Data

All college data lives in **one file**:
```
src/data/collegeData.js
```

| What to update            | Where in collegeData.js       |
|---------------------------|-------------------------------|
| AI knowledge / answers    | `COLLEGE_SYSTEM_PROMPT`       |
| FAQ cards                 | `FAQ_LIST` array              |
| Stats cards (At a Glance) | `STATS` array                 |
| Fee table                 | `FEE_TABLE` array             |
| Contact details           | `CONTACT_INFO` object         |

---

## 🛡️ API Key & Security (Important!)

The app currently calls the Claude AI API directly from the browser.
This works inside the Claude platform, but **for public deployment**,
you should **never expose API keys in frontend code**.

### ✅ Recommended: Node.js/Express Backend

Create a `server.js` file:
```js
const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const { messages, system } = req.body;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,   // stored safely in .env
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system,
      messages
    })
  });

  const data = await response.json();
  res.json(data);
});

app.listen(5000, () => console.log('✅ Backend running on http://localhost:5000'));
```

Create a `.env` file:
```
ANTHROPIC_API_KEY=your_key_here
```

Then update `src/data/api.js` to call:
```
http://localhost:5000/api/chat
```
instead of the Anthropic API directly.

---

## 📦 Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Frontend   | React 18, Bootstrap 5, React-Bootstrap        |
| Styling    | Custom CSS (no CSS-in-JS, easy to understand) |
| AI Engine  | Anthropic Claude (claude-sonnet-4-20250514)   |
| Data       | Real data from vnrvjiet.ac.in (NIRF 2025)     |
| Fonts      | Google Fonts — Inter + Poppins                |

---

## 💡 Future Enhancements (MongoDB Backend)

- **Save chat history** → MongoDB `chats` collection
- **Admin panel** → Edit FAQs from a dashboard (no code changes)
- **Analytics** → Track most-asked questions
- **Notifications** → Email alert when a question isn't answered
- **Multi-language** → Telugu & Hindi support
- **Voice input** → Speech-to-text for questions

---

## 📊 Data Sources

| Data Type              | Source                              |
|------------------------|-------------------------------------|
| Official notices       | vnrvjiet.ac.in (official site)      |
| Rankings & accreditation| NIRF 2025 report                   |
| Fees & admissions      | Collegedunia, Shiksha, CollegeDekho |
| Placements 2025        | Collegedunia (March 2026 update)    |
| Departments & clubs    | Wikipedia + official site           |

---

Made with ❤️ by a VNRVJIET student — for students and parents.
