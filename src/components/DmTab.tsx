// src/components/DmTab.tsx

import React, { useState, useCallback } from "react";
import { DM_PLATFORMS } from "../lib/data";
import { DmTone } from "../types";
import { callClaude } from "../lib/claude";
import { s } from "./styles";

const TONE_MAP: Record<DmTone, string> = {
  casual: "warm and conversational, like texting a friend",
  direct: "professional and concise, no fluff",
  curious: "open with a genuine question before any pitch",
  compliment: "lead with a specific genuine compliment about their content",
};

const PLATFORM_NOTES: Record<string, string> = {
  "WhatsApp (cold)": "2-3 sentences max. Very short.",
  "TikTok DM": "Reference their content. Very casual. Under 3 sentences.",
  "LinkedIn message": "Professional. No emoji. Mention industry context.",
  Email: "Include subject line at top. Slightly longer OK.",
};

export const DmTab: React.FC = () => {
  const [dmPlatform, setDmPlatform] = useState("Instagram DM");
  const [dmTone, setDmTone] = useState<DmTone>("casual");
  const [dmBiz, setDmBiz] = useState("");
  const [dmNiche, setDmNiche] = useState("");
  const [dmHook, setDmHook] = useState("");
  const [dmName, setDmName] = useState("");
  const [dmLoc, setDmLoc] = useState("");
  const [dmResult, setDmResult] = useState("");
  const [dmLoading, setDmLoading] = useState(false);

  const generateDM = useCallback(async () => {
    setDmLoading(true);
    setDmResult("");
    const extra = PLATFORM_NOTES[dmPlatform] ?? "";
    const prompt = `Write a cold outreach message for a freelance web designer.
Platform: ${dmPlatform}
Business: ${dmBiz || "their business"} (${dmNiche || "local business"})${dmLoc ? " in " + dmLoc : ""}
Hook: ${dmHook || "their social media presence"}
Sender: ${dmName || "David"}
Tone: ${TONE_MAP[dmTone]}
${extra ? "Platform note: " + extra : ""}
Rules: Max 4-5 sentences. Sound human, not templated. Reference hook naturally. Soft question or CTA at end. Use [brackets] for personalisation.${dmPlatform === "Email" ? " Start with: Subject: [subject line]" : ""}
Return ONLY the message text.`;
    try {
      const text = await callClaude(prompt, 400);
      setDmResult(text);
    } catch {
      setDmResult("Error generating message. Please try again.");
    }
    setDmLoading(false);
  }, [dmPlatform, dmTone, dmBiz, dmNiche, dmHook, dmName, dmLoc]);

  const copyText = (text: string) => navigator.clipboard.writeText(text);

  return (
    <>
      <div style={s.card}>
        <div style={s.sectionTitle}>Message writer</div>
        <div style={s.grid2}>
          <div>
            <label style={s.label}>Platform</label>
            <select
              style={s.select}
              value={dmPlatform}
              onChange={(e) => setDmPlatform(e.target.value)}
            >
              {DM_PLATFORMS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={s.label}>Tone</label>
            <select
              style={s.select}
              value={dmTone}
              onChange={(e) => setDmTone(e.target.value as DmTone)}
            >
              <option value="casual">Casual & friendly</option>
              <option value="direct">Direct & professional</option>
              <option value="curious">Question-first</option>
              <option value="compliment">Compliment-led</option>
            </select>
          </div>
        </div>
        <div style={s.grid2}>
          <div>
            <label style={s.label}>Business name</label>
            <input
              style={s.input}
              value={dmBiz}
              onChange={(e) => setDmBiz(e.target.value)}
              placeholder="e.g. Spice Garden"
            />
          </div>
          <div>
            <label style={s.label}>Niche</label>
            <input
              style={s.input}
              value={dmNiche}
              onChange={(e) => setDmNiche(e.target.value)}
              placeholder="e.g. Nigerian restaurant"
            />
          </div>
        </div>
        <label style={s.label}>Personalisation hook (something specific you noticed)</label>
        <input
          style={s.input}
          value={dmHook}
          onChange={(e) => setDmHook(e.target.value)}
          placeholder="e.g. their jollof rice video got 8k views but no website in bio"
        />
        <div style={s.grid2}>
          <div>
            <label style={s.label}>Your name</label>
            <input
              style={s.input}
              value={dmName}
              onChange={(e) => setDmName(e.target.value)}
              placeholder="e.g. David"
            />
          </div>
          <div>
            <label style={s.label}>Business location</label>
            <input
              style={s.input}
              value={dmLoc}
              onChange={(e) => setDmLoc(e.target.value)}
              placeholder="e.g. London, Lagos..."
            />
          </div>
        </div>
        <button style={s.btn(dmLoading)} disabled={dmLoading} onClick={generateDM}>
          {dmLoading ? "Writing..." : "Write message ↗"}
        </button>
      </div>

      {dmResult && (
        <div style={s.card}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 500 }}>Your {dmPlatform}</span>
            <button style={s.btnSm} onClick={() => copyText(dmResult)}>
              Copy
            </button>
          </div>
          <div style={{ background: "#f8f8f8", borderRadius: 12, padding: "1rem 1.25rem" }}>
            <div style={s.dmBubble}>{dmResult}</div>
          </div>
          <div style={{ fontSize: 12, color: "#999", marginTop: 8 }}>
            Swap [bracketed] parts before sending.
          </div>
        </div>
      )}
    </>
  );
};
