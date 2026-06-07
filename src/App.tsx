// src/App.tsx

import { useState, useCallback } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SetupTab } from "./components/SetupTab";
import { StrategyTab } from "./components/StrategyTab";
import { DmTab } from "./components/DmTab";
import { QualifyTab } from "./components/QualifyTab";
import { s } from "./components/styles";
import { callClaude } from "./lib/claude";
import { PLATFORMS } from "./lib/data";
import { Location, LocationScope, StrategyContent, TabId } from "./types";

const TAB_LABELS: Record<TabId, string> = {
  setup: "⚙ Setup",
  strategy: "🗺 Strategy",
  dm: "✉ DM writer",
  qualify: "✓ Qualify",
};

export default function App() {
  const [tab, setTab] = useState<TabId>("setup");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set());
  const [selectedNiches, setSelectedNiches] = useState<Set<string>>(new Set());
  const [customNiche, setCustomNiche] = useState("");
  const [locations, setLocations] = useState<Location[]>([]);
  const [strategyContent, setStrategyContent] = useState<StrategyContent | null>(null);
  const [strategyLoading, setStrategyLoading] = useState(false);

  const togglePlatform = useCallback((id: string) => {
    setSelectedPlatforms((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const toggleNiche = useCallback((n: string) => {
    setSelectedNiches((prev) => {
      const next = new Set(prev);
      next.has(n) ? next.delete(n) : next.add(n);
      return next;
    });
  }, []);

  const addLocation = useCallback((name: string, scope: LocationScope) => {
    setLocations((prev) => [...prev, { name, scope }]);
  }, []);

  const removeLocation = useCallback((i: number) => {
    setLocations((prev) => prev.filter((_, idx) => idx !== i));
  }, []);

  const generateStrategy = useCallback(async () => {
    const platforms = [...selectedPlatforms]
      .map((id) => PLATFORMS.find((p) => p.id === id)?.name)
      .filter((n): n is string => Boolean(n));
    const niches = [...selectedNiches];
    if (customNiche) niches.push(customNiche);
    const locs = locations.map((l) => l.name);

    setTab("strategy");
    setStrategyLoading(true);
    setStrategyContent(null);

    try {
      const prompt = `You are a practical sales coach for a freelance web designer doing cold outreach.
Platforms: ${platforms.length ? platforms.join(", ") : "any"}
Niches: ${niches.length ? niches.join(", ") : "general local businesses"}
Locations: ${locs.length ? locs.join(", ") : "not specified"}
Return ONLY valid JSON, no markdown, no backticks:
{"overview":"2-3 sentence summary","platform_tactics":[{"platform":"name","searches":["3-4 search queries or hashtags"],"signal":"what signals they need a website"}],"niche_angles":[{"niche":"name","pain_point":"why they need a website","hook":"one-line opener idea"}],"location_notes":"practical note about the locations","weekly_plan":["5 concrete weekly actions"]}`;

      const text = await callClaude(prompt);
      const clean = text.replace(/```json|```/g, "").trim();
      const data: StrategyContent = JSON.parse(clean);
      setStrategyContent(data);
    } catch {
      setStrategyContent({ error: true } as StrategyContent);
    }
    setStrategyLoading(false);
  }, [selectedPlatforms, selectedNiches, customNiche, locations]);

  return (
    <>
      <div style={s.wrap}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", marginBottom: 8, letterSpacing: "-0.04em" }}>Prospecting Suite</h1>
          <p style={{ color: "#64748b", fontSize: 16 }}>Find high-quality leads and generate winning outreach strategies.</p>
        </div>

        <div style={s.tabs}>
          {(Object.keys(TAB_LABELS) as TabId[]).map((t) => (
            <button key={t} style={s.tab(tab === t)} onClick={() => setTab(t)}>
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>

        {tab === "setup" && (
          <SetupTab
            selectedPlatforms={selectedPlatforms}
            togglePlatform={togglePlatform}
            selectedNiches={selectedNiches}
            toggleNiche={toggleNiche}
            customNiche={customNiche}
            setCustomNiche={setCustomNiche}
            locations={locations}
            addLocation={addLocation}
            removeLocation={removeLocation}
            onGenerate={generateStrategy}
          />
        )}

        {tab === "strategy" && (
          <StrategyTab loading={strategyLoading} content={strategyContent} />
        )}

        {tab === "dm" && <DmTab />}

        {tab === "qualify" && <QualifyTab />}
      </div>
      <Analytics />
    </>
  );
}
