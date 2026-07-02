import React, { useState } from "react";
import Header from "./components/Header";
import ChatTab from "./components/ChatTab";
import FaqTab from "./components/FaqTab";
import "./styles/App.css";

function App() {
  const [activeTab, setActiveTab] = useState("chat");
  const [pendingMessage, setPendingMessage] = useState(null);

  function handleFaqClick(question) {
    setPendingMessage(question);
    setActiveTab("chat");
  }

  function clearPending() {
    setPendingMessage(null);
  }

  return (
    <div className="app-wrapper">
      <Header />

      {/* Tab Navigation */}
      <div className="tab-bar">
        <div className="tab-inner">
          <button
            className={`tab-btn ${activeTab === "chat" ? "active" : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            💬 Ask a Question
          </button>
          <button
            className={`tab-btn ${activeTab === "faq" ? "active" : ""}`}
            onClick={() => setActiveTab("faq")}
          >
            ❓ FAQ &amp; College Info
          </button>
        </div>
      </div>

      {/* Page Content */}
      <main className="main-content">
        {activeTab === "chat" ? (
          <ChatTab pendingMessage={pendingMessage} clearPending={clearPending} />
        ) : (
          <FaqTab onFaqClick={handleFaqClick} />
        )}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <p>
          Data sourced from{" "}
          <a href="https://vnrvjiet.ac.in" target="_blank" rel="noreferrer">
            vnrvjiet.ac.in
          </a>{" "}
          · For exact details always verify with the college directly.
        </p>
      </footer>
    </div>
  );
}

export default App;
