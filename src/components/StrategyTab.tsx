// src/components/StrategyTab.tsx

import React from "react";
import { StrategyContent } from "../types";
import { s } from "./styles";

interface StrategyTabProps {
  loading: boolean;
  content: StrategyContent | null;
}

export const StrategyTab: React.FC<StrategyTabProps> = ({ loading, content }) => {
  return (
    <div>
      {loading && (
        <div style={s.card}>
          <div style={s.outBox}>Generating your strategy...</div>
        </div>
      )}
      {content?.error && (
        <div style={s.card}>
          <div style={s.outBox}>Error. Go back to Setup and try again.</div>
        </div>
      )}
      {content && !content.error && (
        <>
          <div style={s.card}>
            <div style={s.sectionTitle}>Overview</div>
            <div style={{ ...s.infoBox, background: "#fff", border: "1px solid #eee" }}>
              {content.overview}
            </div>
          </div>

          {content.platform_tactics?.length > 0 && (
            <div style={s.card}>
              <div style={s.sectionTitle}>Platform tactics</div>
              {content.platform_tactics.map((pt, i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 3 }}>{pt.platform}</div>
                  <div style={{ fontSize: 13, color: "#777", marginBottom: 5 }}>
                    Signal: {pt.signal}
                  </div>
                  <div>
                    {(pt.searches || []).map((q, j) => (
                      <span key={j} style={s.tag}>
                        {q}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {content.niche_angles?.length > 0 && (
            <div style={s.card}>
              <div style={s.sectionTitle}>Niche angles</div>
              {content.niche_angles.map((n, i) => (
                <div key={i} style={{ borderBottom: "1px solid #f0f0f0", padding: "8px 0" }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{n.niche}</div>
                  <div style={{ fontSize: 13, color: "#777", marginTop: 2 }}>
                    Pain point: {n.pain_point}
                  </div>
                  <div style={{ fontSize: 13, color: "#777" }}>Hook idea: {n.hook}</div>
                </div>
              ))}
            </div>
          )}

          {content.location_notes && (
            <div style={s.card}>
              <div style={s.sectionTitle}>Location notes</div>
              <div style={{ fontSize: 14, lineHeight: 1.7, color: "#444" }}>
                {content.location_notes}
              </div>
            </div>
          )}

          {content.weekly_plan?.length > 0 && (
            <div style={s.card}>
              <div style={s.sectionTitle}>Weekly action plan</div>
              {content.weekly_plan.map((a, i) => (
                <div key={i} style={s.checkRow}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: "#999", minWidth: 18 }}>
                    {i + 1}
                  </span>
                  <span>{a}</span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
      {!loading && !content && (
        <div style={s.infoBox}>
          Complete the Setup tab first, then click "Generate full strategy".
        </div>
      )}
    </div>
  );
};
