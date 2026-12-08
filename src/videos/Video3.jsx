import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BigNumber, Caption, CtaBar, FadeIn, HumanSlot, Kinetic, Logo, Mascot, MascotBubble, Shell, GREEN, USE_HUMAN } from "../components/Shared";

// AUDIO: voiceover3.mp3 + optional music.mp3 — timing unchanged.
// MASCOT: brand mascot guides the LinkedIn fix. HUMAN: set USE_HUMAN=true in
// Shared.jsx + drop your photo at public/assets/human.jpg for the hook/CTA.

// VIDEO 3 — "LinkedIn Invisible"
// Portrait 1080x1920, 60s, 30fps = 1800 frames
// Scenes: 0-5s hook, 5-25s invisible problem, 25-45s recruiter SEO fix, 45-60s CTA
export const CraftureVideo3 = () => {
  return (
    <Shell>
      <Audio src={staticFile("audio/voiceover3.mp3")} />
      {/* Music disabled: public/audio/music.mp3 is not in the repo. Re-enable by uploading music.mp3 and uncommenting the next line. */}
      {/* <Audio src={staticFile("audio/music.mp3")} volume={0.15} /> */}
      <Logo />
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 36, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Kinetic text="Recruiters can't find you." accentWords={["you"]} />
          <Caption>Your LinkedIn is invisible in recruiter search.</Caption>
          {USE_HUMAN ? <HumanSlot size={280} /> : <Mascot size={280} mood="worried" />}
        </AbsoluteFill>
      </Sequence>

      <Sequence from={150} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn delay={0}>
            <BigNumber value="82%" label="of US companies use social media to find candidates who aren't applying" />
          </FadeIn>
          <FadeIn delay={20}>
            <BigNumber value="8×" label="more likely to be hired when found on social vs. a job board" color={GREEN} />
          </FadeIn>
          <FadeIn delay={40}>
            <Caption>But only if your headline, About, and skills match what recruiters actually search for.</Caption>
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={750} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn>
            <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.15, color: "#17251F", textAlign: "center" }}>
              LinkedIn Recruiter SEO
            </div>
          </FadeIn>
          {[
            "Headline that matches recruiter searches",
            "About section with the right keywords",
            "Skills + experience aligned to real JDs",
          ].map((t, i) => (
            <FadeIn key={t} delay={i * 20}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #E5EAE6",
                  borderRadius: 16,
                  padding: "22px 26px",
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#252B28",
                  display: "flex",
                  gap: 16,
                }}
              >
                <span style={{ color: GREEN }}>✓</span> {t}
              </div>
            </FadeIn>
          ))}
          <FadeIn delay={60}>
            <MascotBubble text="Plus referrals — hiring leaders now prefer referrals over cold applicants." mood="happy" size={180} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1350} durationInFrames={450}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <FadeIn>
            <div style={{ fontSize: 56, fontWeight: 900, textAlign: "center", color: "#17251F", lineHeight: 1.15 }}>
              Get found. Get called.
            </div>
          </FadeIn>
          {USE_HUMAN ? <HumanSlot size={200} /> : <Mascot size={220} mood="happy" />}
          <CtaBar />
          <div style={{ fontSize: 26, color: "#64748B" }}>Free Career GPS Report • crafture.me</div>
        </AbsoluteFill>
      </Sequence>
    </Shell>
  );
};
