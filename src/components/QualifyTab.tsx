// src/components/QualifyTab.tsx

import React, { useState } from "react";
import { QUALIFY_BASE, QUALIFY_EXTRA, QUALIFY_PLATFORMS } from "../lib/data";
import { s } from "./styles";

export const QualifyTab: React.FC = () => {
  const [qPlatform, setQPlatform] = useState("Instagram");
  const [qualifyChecks, setQualifyChecks] = useState<Record<string, boolean>>({});

  const qualifyItems = [...QUALIFY_BASE, ...(QUALIFY_EXTRA[qPlatform] ?? [])];
  const qualifyScore = qualifyItems.reduce(
    (acc, q, i) => acc + (qualifyChecks[qPlatform + i] ? q.w : 0),
    0
  );
  const qualifyTotal = qualifyItems.reduce((acc, q) => acc + q.w, 0);
  const qualifyPct = qualifyTotal ? Math.round((qualifyScore / qualifyTotal) * 100) : 0;

  const verdict =
    qualifyPct >= 70
      ? "Strong lead — DM now"
      : qualifyPct >= 45
      ? "Worth reaching out"
      : "Skip this one";

  const verdictColor =
    qualifyPct >= 70 ? "#1D9E75" : qualifyPct >= 45 ? "#BA7517" : "#E24B4A";

  return (
    <>
      <div style={s.card}>
        <div style={s.sectionTitle}>Lead qualifier</div>
        <label style={s.label}>Platform you found them on</label>
        <select
          style={{ ...s.select, marginBottom: 16 }}
          value={qPlatform}
          onChange={(e) => {
            setQPlatform(e.target.value);
            setQualifyChecks({});
          }}
        >
          {QUALIFY_PLATFORMS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>

        {qualifyItems.map((q, i) => (
          <div key={i} style={s.checkRow}>
            <input
              type="checkbox"
              id={`qc${i}`}
              checked={!!qualifyChecks[qPlatform + i]}
              onChange={(e) =>
                setQualifyChecks((prev) => ({ ...prev, [qPlatform + i]: e.target.checked }))
              }
              style={{ marginTop: 2, cursor: "pointer" }}
            />
            <label htmlFor={`qc${i}`} style={{ cursor: "pointer" }}>
              {q.q}{" "}
              <span style={{ fontSize: 11, color: "#aaa" }}>(×{q.w})</span>
            </label>
          </div>
        ))}

        <div style={{ marginTop: 14 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 14,
              marginBottom: 6,
            }}
          >
            <span>
              Score: <strong>{qualifyScore}</strong> / {qualifyTotal}
            </span>
            <span style={{ color: verdictColor, fontSize: 13 }}>{verdict}</span>
          </div>
          <div style={{ height: 8, background: "#f1f5f9", borderRadius: 99, overflow: "hidden" }}>
            <div style={s.scoreBar(qualifyPct)} />
          </div>
        </div>
      </div>

      <div style={s.infoBox}>
        Aim for 60%+ before DMing. Sweet spot for budget: 500–5k followers — established enough
        to pay, small enough to not have an agency yet.
      </div>
    </>
  );
};
