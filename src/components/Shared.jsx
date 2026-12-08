import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const GREEN = "#15803D";
export const FOREST = "#17251F";
export const BG = "#F5F7F5";
export const BORDER = "#E5EAE6";

// ---------------------------------------------------------------------------
// HUMAN SLOT — real human, no fake person
// Set USE_HUMAN = true in a video file and drop YOUR photo at
// public/assets/human.jpg (portrait, 1080x1080+). Then the hook + CTA scenes
// show your photo in a round frame instead of the mascot.
// Default false, so a render never shows a fake / stock human.
// ---------------------------------------------------------------------------
export const USE_HUMAN = false;

// ---------------------------------------------------------------------------
// MASCOT ASSET FLAG — temporary fallback so GitHub Actions can render
// Video 4 WITHOUT the binary mascot file.
// - false (current): Mascot renders a pure-CSS placeholder in the locked
//   look (black faceless round head, green blazer, white shirt, green tie,
//   black trousers) — no eyes/mouth, no fake person. Render succeeds.
// - true: Mascot renders the real file
//   public/assets/crafture-mascot-transparent.webp (1.4 MB).
// Flip this to true the moment that webp is uploaded to the repo
// (browser Add file → Upload files, or any binary-capable push), and
// delete the placeholder branch. Do NOT ship the placeholder as final.
// ---------------------------------------------------------------------------
export const MASCOT_ASSET_AVAILABLE = false;

// Fade + slide-in helper, frame-based
export const FadeIn = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame - delay, [0, 15], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ opacity, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

// Word-by-word kinetic headline: each word pops in with a spring
export const Kinetic = ({ text, fontSize = 96, color = FOREST, accentWords = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{ fontSize, fontWeight: 900, lineHeight: 1.08, color, textAlign: "center" }}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - i * 4, fps, config: { damping: 11, stiffness: 180 } });
        const isAccent = accentWords.includes(w.replace(/[^a-zA-Z0-9%×–-]/g, ""));
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              transform: `scale(${Math.max(s, 0)}) translateY(${interpolate(s, [0, 1], [20, 0])}px)`,
              opacity: s,
              color: isAccent ? GREEN : color,
              marginRight: 18,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

// Brand mascot — the green-blazer character from the Crafture logo.
// Bobs gently, springs in. mood: "worried" tilts it, "happy" bounces more.
// When MASCOT_ASSET_AVAILABLE is false, renders a pure-CSS placeholder in
// the locked look (faceless black round head, green blazer, white shirt,
// green tie) so renders succeed without the binary webp. No eyes/mouth.
export const Mascot = ({ size = 260, mood = "neutral", style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12 } });
  const bob = Math.sin(frame / 12) * (mood === "happy" ? 14 : 7);
  const tilt = mood === "worried" ? -4 : mood === "happy" ? 3 : 0;
  if (!MASCOT_ASSET_AVAILABLE) {
    const w = size;
    const head = w * 0.42;
    return (
      <div
        style={{
          transform: `scale(${enter}) translateY(${bob}px) rotate(${tilt}deg)`,
          transformOrigin: "bottom center",
          width: w,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          ...style,
        }}
      >
        {/* faceless black round head */}
        <div style={{ width: head, height: head, borderRadius: "50%", background: "#111111" }} />
        {/* green blazer + white shirt + green tie */}
        <div
          style={{
            width: w * 0.72,
            height: w * 0.62,
            background: GREEN,
            borderRadius: "18px 18px 12px 12px",
            marginTop: -6,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 10,
            boxSizing: "border-box",
          }}
        >
          <div style={{ width: w * 0.2, height: w * 0.34, background: "#fff", borderRadius: 6 }} />
          <div style={{ width: 14, height: w * 0.22, background: GREEN, border: "2px solid #fff", marginTop: -w * 0.3 }} />
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#64748B", marginTop: 8 }}>CRAFTURE MASCOT — placeholder</div>
      </div>
    );
  }
  return (
    <div
      style={{
        transform: `scale(${enter}) translateY(${bob}px) rotate(${tilt}deg)`,
        transformOrigin: "bottom center",
        ...style,
      }}
    >
      <Img
        src={staticFile("assets/crafture-mascot-transparent.webp")}
        style={{ width: size, height: "auto", display: "block" }}
      />
    </div>
  );
};

// Mascot + speech bubble — the mascot "says" the line, like a guide
export const MascotBubble = ({ text, mood = "neutral", size = 220 }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 20, justifyContent: "center" }}>
    <Mascot size={size} mood={mood} />
    <div
      style={{
        background: "#fff",
        border: `1px solid ${BORDER}`,
        borderRadius: "24px 24px 24px 6px",
        padding: "22px 26px",
        fontSize: 30,
        fontWeight: 700,
        color: "#252B28",
        lineHeight: 1.3,
        maxWidth: 560,
        boxShadow: "0 8px 24px rgba(23,37,31,0.08)",
      }}
    >
      {text}
    </div>
  </div>
);

// Your real photo, when USE_HUMAN is true. Returns nothing otherwise,
// so the render never shows a placeholder person.
export const HumanSlot = ({ size = 260 }) => {
  if (!USE_HUMAN) return null;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        border: `6px solid ${GREEN}`,
        boxShadow: "0 12px 32px rgba(21,128,61,0.25)",
        flexShrink: 0,
      }}
    >
      <Img src={staticFile("assets/human.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

// Thin progress bar across the top — shows where you are in the 60s
export const ProgressBar = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = (frame / durationInFrames) * 100;
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, background: BORDER }}>
      <div style={{ width: `${pct}%`, height: "100%", background: GREEN }} />
    </div>
  );
};

export const BigNumber = ({ value, label, delay = 0, color = FOREST }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  return (
    <div
      style={{
        background: "#fff",
        border: `1px solid ${BORDER}`,
        borderRadius: 20,
        padding: "28px 20px",
        textAlign: "center",
        transform: `scale(${scale})`,
        width: "100%",
      }}
    >
      <div style={{ fontSize: 84, fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 26, color: "#64748B", marginTop: 10, lineHeight: 1.3 }}>{label}</div>
    </div>
  );
};

// Animated score bar — fills up to the score as the scene plays
export const ScoreBar = ({ score = 72, label = "Career Health Score — SAMPLE" }) => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [0, 45], [0, score], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: 20, padding: 28, textAlign: "center" }}>
      <div style={{ fontSize: 28, color: "#64748B" }}>{label}</div>
      <div style={{ fontSize: 110, fontWeight: 900, color: GREEN, lineHeight: 1.1 }}>{Math.round(pct)}/100</div>
      <div style={{ height: 16, background: "#E5EAE6", borderRadius: 999, overflow: "hidden", marginTop: 12 }}>
        <div style={{ width: `${pct}%`, height: "100%", background: GREEN, borderRadius: 999 }} />
      </div>
      <div style={{ fontSize: 28, color: "#252B28", marginTop: 14 }}>+ 30 / 60 / 90-day roadmap</div>
    </div>
  );
};

export const Caption = ({ children }) => (
  <div
    style={{
      fontSize: 34,
      lineHeight: 1.35,
      color: "#252B28",
      fontWeight: 600,
      textAlign: "center",
      padding: "0 48px",
    }}
  >
    {children}
  </div>
);

export const CtaBar = () => (
  <div
    style={{
      background: GREEN,
      color: "#fff",
      borderRadius: 999,
      padding: "22px 36px",
      fontSize: 32,
      fontWeight: 800,
      textAlign: "center",
    }}
  >
    Check My Job Search — crafture.me
  </div>
);

export const Logo = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: 14,
        background: GREEN,
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 32,
        fontWeight: 900,
      }}
    >
      C
    </div>
    <div style={{ fontSize: 32, fontWeight: 800, color: FOREST }}>Crafture</div>
    <div style={{ fontSize: 24, color: "#64748B", fontWeight: 600 }}>Career GPS</div>
  </div>
);

// Portrait shell: 1080x1920, light-first, safe padding
export const Shell = ({ children, bg = BG }) => (
  <div
    style={{
      width: 1080,
      height: 1920,
      background: bg,
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
      padding: "72px 56px 88px",
      boxSizing: "border-box",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <ProgressBar />
    {children}
  </div>
);
