import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { BigNumber, Caption, CtaBar, FadeIn, Kinetic, Logo, Mascot, MascotBubble, ScoreBar, Shell, GREEN, FOREST } from "../components/Shared";

// VIDEO 4 — "FEAR: 300 Applications, 0 Calls — November Cuts"
// Episode 004, Emotion: FEAR (one emotion, held end-to-end)
// Portrait 1080x1920, 60s, 30fps = 1800 frames
// RADAR 8 Dec 2026 (Tavily + Exa, verified): Nov 2026 US employers announced
// 75,321 job cuts, AI cited for 20,992 (Challenger, Gray & Christmas via
// Times of India); BLS 4 Dec 2026 payrolls -6,000, unemployment 4.0%,
// healthcare +17,000. H-1B 60-day grace STILL in effect — DHS Sept 2026
// proposal to remove it is NOT final. No other numbers are used.
// Scenes: 0-5s hook, 5-20s proof, 20-40s gatekeeper, 40-55s fix, 55-60s CTA
// AUDIO BLOCKER: voiceover4.mp3 does not exist yet. Script with timings +
// emotion marks is in STORYBOARD-Video4-Fear.md. Do NOT wire <Audio> until
// voiceover4.mp3 is in public/audio/. Music stays out (music.mp3 missing).
// MASCOT: faceless, no eyes/mouth — emotion via posture/tilt/camera/voice only.

const RED = "#DC2626";

// Dost — the worried job seeker. A labelled card, not a second image asset.
// Gatekeeper — the deadpan ATS robot. A labelled card + REJECTED stamp.
const CharacterCard = ({ name, line, bg, border }) => (
  <div
    style={{
      background: bg,
      border: `2px solid ${border}`,
      borderRadius: 20,
      padding: "24px 28px",
      width: "100%",
      boxSizing: "border-box",
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: 2, color: border }}>{name}</div>
    <div style={{ fontSize: 34, fontWeight: 700, color: FOREST, lineHeight: 1.3, marginTop: 8 }}>{line}</div>
  </div>
);

const Stamp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 9, stiffness: 200 } });
  return (
    <div
      style={{
        transform: `scale(${s}) rotate(-8deg)`,
        border: `6px solid ${RED}`,
        color: RED,
        borderRadius: 12,
        padding: "10px 28px",
        fontSize: 64,
        fontWeight: 900,
        letterSpacing: 4,
      }}
    >
      REJECTED
    </div>
  );
};

const FunnelBar = ({ label, pct, delay }) => {
  const frame = useCurrentFrame();
  const w = interpolate(frame - delay, [0, 40], [0, pct], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "100%" }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: FOREST }}>{label}</div>
      <div style={{ height: 28, background: "#E5EAE6", borderRadius: 999, overflow: "hidden", marginTop: 8 }}>
        <div style={{ width: `${w}%`, height: "100%", background: w > 50 ? RED : GREEN, borderRadius: 999 }} />
      </div>
    </div>
  );
};

export const CraftureVideo4 = () => {
  return (
    <Shell>
      <Logo />
      {/* 0-5s HOOK — FEAR, one frame, one line */}
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 36, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Kinetic text="300 applications. 0 calls." accentWords={["0"]} />
          <Caption>November mein 75,321 logon ki naukri gayi.</Caption>
          <Mascot size={280} mood="worried" />
        </AbsoluteFill>
      </Sequence>

      {/* 5-20s PROOF — verified numbers only, animated count-up cards */}
      <Sequence from={150} durationInFrames={450}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn delay={0}>
            <BigNumber value="75,321" label="US job cuts announced, Nov 2026 (Challenger)" color={RED} />
          </FadeIn>
          <FadeIn delay={20}>
            <BigNumber value="20,992" label="of those cuts blamed on AI (Challenger)" color={RED} />
          </FadeIn>
          <FadeIn delay={40}>
            <BigNumber value="4.0%" label="US unemployment, Nov 2026 (BLS, 4 Dec 2026)" />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      {/* 20-40s BOTTLENECK — Dost vs Gatekeeper, stamp lands */}
      <Sequence from={600} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 32, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <FadeIn>
            <CharacterCard name="DOST — JOB SEEKER" line="“Bhai, maine to 300 apply kiye… ek call nahi aaya.”" bg="#FFF7ED" border="#EA580C" />
          </FadeIn>
          <FadeIn delay={15}>
            <CharacterCard name="ATS GATEKEEPER" line="“Resume padha hi nahi gaya. Keywords match nahi hue.”" bg="#F1F5F9" border="#64748B" />
          </FadeIn>
          <Stamp />
          <FadeIn delay={30}>
            <FunnelBar label="Applications → Recruiter Screen" pct={100} delay={0} />
          </FadeIn>
          <FadeIn delay={40}>
            <FunnelBar label="Recruiter Screen → Interview" pct={8} delay={0} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      {/* 40-55s FIX — Hero, SAMPLE score, 60-day grace fact */}
      <Sequence from={1200} durationInFrames={450}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn>
            <MascotBubble text="Ruk. Darr mat — pehle bottleneck dhoond. H-1B ka 60-day grace abhi bhi hai, koi final rule nahi aaya." mood="neutral" size={200} />
          </FadeIn>
          <FadeIn delay={20}>
            <ScoreBar score={72} />
          </FadeIn>
          <FadeIn delay={30}>
            <Caption>Resume + LinkedIn vs 90+ real US job descriptions. 2 minutes.</Caption>
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      {/* 55-60s CTA — fear → hope, one CTA only */}
      <Sequence from={1650} durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <FadeIn>
            <div style={{ fontSize: 56, fontWeight: 900, textAlign: "center", color: FOREST, lineHeight: 1.15 }}>
              Darr se plan banao.
              <br />
              <span style={{ color: GREEN }}>2 minutes mein pata karo.</span>
            </div>
          </FadeIn>
          <Mascot size={220} mood="happy" />
          <CtaBar />
        </AbsoluteFill>
      </Sequence>
    </Shell>
  );
};
