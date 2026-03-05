import { useState } from "react";

export default function DocumentTabs() {
  const [tab, setTab] = useState("summary");

  return (
    <div>
      <ul className="nav nav-tabs">
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "summary" ? "active" : ""}`}
            onClick={() => setTab("summary")}
          >
            Summary
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "insights" ? "active" : ""}`}
            onClick={() => setTab("insights")}
          >
            Insights
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "qa" ? "active" : ""}`}
            onClick={() => setTab("qa")}
          >
            Q&A
          </button>
        </li>
      </ul>

      <div className="card shadow-sm mt-4">
        <div className="card-body">
          {tab === "summary" && (
            <>
              <h5>Executive Summary</h5>
              <ul>
                <li>This is a sample summary output.</li>
                <li>AI generated summary will appear here.</li>
              </ul>
            </>
          )}

          {tab === "insights" && (
            <>
              <h5>Key Insights</h5>
              <p>Important insights extracted from the document.</p>
            </>
          )}

          {tab === "qa" && (
            <>
              <h5>Ask a Question</h5>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Ask something about this document..."
              />
              <button className="btn btn-dark">Ask</button>

              <div className="mt-3">
                <strong>Answer:</strong> AI response will appear here.
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}