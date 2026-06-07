// src/components/SetupTab.tsx

import React, { useState } from "react";
import { PLATFORMS, NICHES } from "../lib/data";
import { Location, LocationScope } from "../types";
import { s } from "./styles";

interface SetupTabProps {
  selectedPlatforms: Set<string>;
  togglePlatform: (id: string) => void;
  selectedNiches: Set<string>;
  toggleNiche: (n: string) => void;
  customNiche: string;
  setCustomNiche: (v: string) => void;
  locations: Location[];
  addLocation: (name: string, scope: LocationScope) => void;
  removeLocation: (i: number) => void;
  onGenerate: () => void;
}

export const SetupTab: React.FC<SetupTabProps> = ({
  selectedPlatforms,
  togglePlatform,
  selectedNiches,
  toggleNiche,
  customNiche,
  setCustomNiche,
  locations,
  addLocation,
  removeLocation,
  onGenerate,
}) => {
  const [locInput, setLocInput] = useState("");
  const [locScope, setLocScope] = useState<LocationScope>("local");

  const handleAddLocation = () => {
    if (!locInput.trim()) return;
    addLocation(locInput.trim(), locScope);
    setLocInput("");
  };

  return (
    <>
      {/* Platforms */}
      <div style={s.card}>
        <div style={s.sectionTitle}>Platforms</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: 12,
            marginBottom: 10,
          }}
        >
          {PLATFORMS.map((p) => (
            <div
              key={p.id}
              style={s.platformCard(selectedPlatforms.has(p.id))}
              onClick={() => togglePlatform(p.id)}
            >
              <div style={{ fontSize: 22 }}>{p.icon}</div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  marginTop: 3,
                  color: selectedPlatforms.has(p.id) ? "#1e40af" : "#111",
                }}
              >
                {p.name}
              </div>
              <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{p.desc}</div>
            </div>
          ))}
        </div>
        {selectedPlatforms.size > 0 && (
          <div style={s.infoBox}>
            {[...selectedPlatforms].map((id) => {
              const p = PLATFORMS.find((x) => x.id === id);
              if (!p) return null;
              return (
                <div
                  key={id}
                  style={{ borderLeft: "2px solid #e2e8f0", paddingLeft: 12, marginBottom: 12 }}
                >
                  <strong>{p.name}:</strong> {p.tips}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Niches */}
      <div style={s.card}>
        <div style={s.sectionTitle}>Niches</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
          {NICHES.map((n) => (
            <div
              key={n}
              style={s.nichePill(selectedNiches.has(n))}
              onClick={() => toggleNiche(n)}
            >
              {n}
            </div>
          ))}
        </div>
        <label style={s.label}>Custom niche</label>
        <input
          style={s.input}
          value={customNiche}
          onChange={(e) => setCustomNiche(e.target.value)}
          placeholder="e.g. barber shop, yoga studio, law firm..."
        />
      </div>

      {/* Locations */}
      <div style={s.card}>
        <div style={s.sectionTitle}>Locations</div>
        <div style={s.grid2}>
          <div>
            <label style={s.label}>Add city or country</label>
            <input
              style={s.input}
              value={locInput}
              onChange={(e) => setLocInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddLocation()}
              placeholder="e.g. Lagos, UK, Dubai..."
            />
          </div>
          <div>
            <label style={s.label}>Scope</label>
            <select
              style={s.select}
              value={locScope}
              onChange={(e) => setLocScope(e.target.value as LocationScope)}
            >
              <option value="local">Local (city-level)</option>
              <option value="national">National (country-wide)</option>
              <option value="international">International / remote</option>
            </select>
          </div>
        </div>
        <button style={{ ...s.btnSm, marginTop: 8 }} onClick={handleAddLocation}>
          + Add location
        </button>
        <div style={{ marginTop: 8 }}>
          {locations.map((l, i) => (
            <span key={i} style={s.tag}>
              {l.name}{" "}
              <span style={{ fontSize: 11, opacity: 0.7 }}>({l.scope})</span>
              <span style={{ cursor: "pointer", marginLeft: 2 }} onClick={() => removeLocation(i)}>
                ×
              </span>
            </span>
          ))}
        </div>
        <div style={s.infoBox}>
          International tip: US, UK, Canada and Australia clients pay significantly more. If
          you're comfortable with remote work, add those markets.
        </div>
      </div>

      <button style={s.btn(false)} onClick={onGenerate}>
        Generate full strategy ↗
      </button>
    </>
  );
};
