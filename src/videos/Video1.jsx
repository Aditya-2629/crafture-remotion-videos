import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { BigNumber, Caption, CtaBar, FadeIn, HumanSlot, Kinetic, Logo, Mascot, MascotBubble, ScoreBar, Shell, GREEN, USE_HUMAN } from "../components/Shared";

// AUDIO: voiceover1.mp3 + optional music.mp3 — already wired, timing unchanged.
// MASCOT: brand mascot (green blazer) guides every scene. HUMAN: set USE_HUMAN=true
// in Shared.jsx and drop your photo at public/assets/human.jpg to show your
// real face in the hook + CTA instead of the mascot.

// VIDEO 1 — "300 Applications, 0 Calls"
// Portrait 1080x1920, 60s, 30fps = 1800 frames
// Scenes: 0-5s hook, 5-20s math, 20-40s bottleneck, 40-55s fix, 55-60s CTA
export const CraftureVideo1 = () => {
  return (
    <Shell>
      <Audio src={staticFile("audio/voiceover1.mp3")} />
      {/* Music disabled: public/audio/music.mp3 is not in the repo. Re-enable by uploading music.mp3 and uncommenting the next line. */}
      {/* <Audio src={staticFile("audio/music.mp3")} volume={0.15} /> */}
      <Logo />
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 36, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Kinetic text="300 applications. 0 calls." accentWords={["0"]} />
          <Caption>It wasn&apos;t you. It was the bottleneck.</Caption>
          {USE_HUMAN ? <HumanSlot size={280} /> : <Mascot size={280} mood="worried" />}
        </AbsoluteFill>
      </Sequence>

      <Sequence from={150} durationInFrames={450}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn delay={0}>
            <BigNumber value="242" label="applications per US job posting" />
          </FadeIn>
          <FadeIn delay={20}>
            <BigNumber value="75%" label="resumes filtered by AI before a human sees them" color="#DC2626" />
          </FadeIn>
          <FadeIn delay={40}>
            <BigNumber value="2–3%" label="of applicants ever get an interview" />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={600} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 36, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <FadeIn>
            <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.15, color: "#17251F", textAlign: "center" }}>
              Your resume was stuck at
              <br />
              <span style={{ color: "#DC2626" }}>Recruiter Screen</span>
            </div>
          </FadeIn>
          <FadeIn delay={15}>
            <MascotBubble text="Wrong keywords. No STAR results. LinkedIn wasn't showing up." mood="worried" size={200} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1200} durationInFrames={450}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn>
            <Caption>
              Crafture compared my resume + LinkedIn against <b>90+ real US job descriptions</b> — found the
              bottleneck in 2 minutes.
            </Caption>
          </FadeIn>
          <FadeIn delay={20}>
            <ScoreBar score={72} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1650} durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <FadeIn>
            <div style={{ fontSize: 56, fontWeight: 900, textAlign: "center", color: "#17251F", lineHeight: 1.15 }}>
              Find out why in 2 minutes.
            </div>
          </FadeIn>
          {USE_HUMAN ? <HumanSlot size={200} /> : <Mascot size={220} mood="happy" />}
          <CtaBar />
        </AbsoluteFill>
      </Sequence>
    </Shell>
  );
};
