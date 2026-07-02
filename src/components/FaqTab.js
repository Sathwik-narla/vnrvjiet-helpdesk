import React, { useState } from "react";
import { FAQ_LIST, STATS, CONTACT_INFO, FEE_TABLE } from "../data/collegeData";
import "../styles/FaqTab.css";

const CATEGORIES = ["All", ...new Set(FAQ_LIST.map((f) => f.category))];

function FaqTab({ onFaqClick }) {
  const [activeCat, setActiveCat] = useState("All");

  const filtered =
    activeCat === "All"
      ? FAQ_LIST
      : FAQ_LIST.filter((f) => f.category === activeCat);

  return (
    <div className="faq-tab">

      {/* ── Stats Grid ── */}
      <section className="section">
        <h2 className="sec-title">📊 VNRVJIET At a Glance</h2>
        <p className="sec-sub">
          Real data sourced from{" "}
          <a href="https://vnrvjiet.ac.in" target="_blank" rel="noreferrer">
            vnrvjiet.ac.in
          </a>{" "}
          and NIRF 2025 report.
        </p>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Fee Table ── */}
      <section className="section">
        <h2 className="sec-title">💰 Fee Structure (2025–26)</h2>
        <p className="sec-sub">Convener quota fees set by TAFRC / Govt. of Telangana.</p>
        <div className="table-wrapper">
          <table className="fee-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Quota / Exam</th>
                <th>Total Fee</th>
              </tr>
            </thead>
            <tbody>
              {FEE_TABLE.map((row, i) => (
                <tr key={i}>
                  <td>{row.course}</td>
                  <td>{row.quota}</td>
                  <td className="fee-amt">{row.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-note">
          ⚠️ Management Quota (Cat-B) fees are higher — contact the admissions office for exact figures.
        </p>
      </section>

      {/* ── FAQ Cards ── */}
      <section className="section">
        <h2 className="sec-title">❓ Frequently Asked Questions</h2>
        <p className="sec-sub">Click any question — the AI will answer it instantly in the Chat tab.</p>

        {/* Category filter */}
        <div className="cat-filters" role="tablist" aria-label="FAQ categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCat === cat}
              className={`cat-btn ${activeCat === cat ? "active" : ""}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="faq-grid">
          {filtered.map((faq, i) => (
            <button
              key={i}
              className="faq-card"
              onClick={() => onFaqClick(faq.question)}
              aria-label={`Ask: ${faq.question}`}
            >
              <span className="faq-icon">{faq.icon}</span>
              <div className="faq-body">
                <span className="faq-q">{faq.question}</span>
                <span className="faq-badge">{faq.category}</span>
              </div>
              <span className="faq-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="section">
        <h2 className="sec-title">📍 Contact &amp; Location</h2>
        <div className="contact-grid">

          <div className="contact-card">
            <div className="c-icon">📍</div>
            <div className="c-label">Address</div>
            <div className="c-value">{CONTACT_INFO.address}</div>
          </div>

          <div className="contact-card">
            <div className="c-icon">📞</div>
            <div className="c-label">Phone</div>
            <div className="c-value">
              General: <strong>{CONTACT_INFO.phoneGeneral}</strong><br />
              Admissions: <strong>{CONTACT_INFO.phoneAdmissions}</strong>
            </div>
          </div>

          <div className="contact-card">
            <div className="c-icon">✉️</div>
            <div className="c-label">Email</div>
            <div className="c-value email-val">
              {CONTACT_INFO.emailGeneral}<br />
              {CONTACT_INFO.emailAdmissions}
            </div>
          </div>

          <div className="contact-card">
            <div className="c-icon">🌐</div>
            <div className="c-label">Website &amp; Codes</div>
            <div className="c-value">
              <a
                href={`https://${CONTACT_INFO.website}`}
                target="_blank"
                rel="noreferrer"
                className="website-link"
              >
                {CONTACT_INFO.website}
              </a>
              <br />
              EAMCET Code: <strong>{CONTACT_INFO.eamcetCode}</strong><br />
              PGCET Code: <strong>{CONTACT_INFO.pgcetCode}</strong>
            </div>
          </div>

        </div>

        {/* Fraud warning (from official site) */}
        <div className="warning-box">
          ⚠️ <strong>Official Notice:</strong> VNRVJIET does NOT engage any agents or consultants
          for filling Management Quota (Category-B &amp; NRI) seats. Parents and students are
          advised not to be misguided by any agencies. Contact the college directly for admissions.
        </div>
      </section>

    </div>
  );
}

export default FaqTab;
