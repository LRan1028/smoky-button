"use client";

import { useState } from "react";
import SmokyButton from "@/components/ui/component";

type SmokeColors = {
  primary: string;
  secondary: string;
  shadow: string;
};


const DEFAULT_SMOKE_COLORS: SmokeColors = {
  primary: "#002FA7",
  secondary: "#5C331F",
  shadow: "#050506",
};

const controls: Array<{ key: keyof SmokeColors; label: string }> = [
  { key: "primary", label: "Klein blue" },
  { key: "secondary", label: "Brown" },
  { key: "shadow", label: "Black" },
];

export default function DefaultDemo() {
  const [colors, setColors] = useState<SmokeColors>({ ...DEFAULT_SMOKE_COLORS });

  const updateColor = (key: keyof SmokeColors, value: string) => {
    setColors((current) => ({ ...current, [key]: value }));
  };

  return (
    <main className="smoky-demo">
      <div className="smoky-demo__content">
        <SmokyButton colors={colors}>Smoky Button</SmokyButton>

        <div className="smoky-demo__controls" aria-label="Smoke colors">
          {controls.map(({ key, label }) => (
            <label className="smoky-color-control" key={key}>
              <input
                type="color"
                value={colors[key]}
                aria-label={label}
                onChange={(event) => updateColor(key, event.target.value)}
              />
              <span className="smoky-color-control__text">
                <span className="smoky-color-control__name">{label}</span>
                <code>{colors[key].toUpperCase()}</code>
              </span>
            </label>
          ))}
        </div>
      </div>
    </main>
  );
}
