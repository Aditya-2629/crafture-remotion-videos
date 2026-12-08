import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BigNumber, Caption, CtaBar, FadeIn, HumanSlot, Kinetic, Logo, Mascot, MascotBubble, Shell, GREEN, USE_HUMAN } from "../components/Shared";

// AUDIO: voiceover2.mp3 + optional music.mp3 — timing unchanged.
// MASCOT: brand mascot guides the funnel. HUMAN: set USE_HUMAN=true in
// Shared.jsx + drop your photo at public/assets/human.jpg for the hook/CTA.

// VIDEO 2 — "ATS Ate My Resume"
// Portrait 1080x1920, 60s, 30fps = 1800 frames
// Scenes: 0-5s hook, 5-25s ATS funnel, 25-45s JD match fix, 45-60s CTA
export const CraftureVideo2 = () => {
  return (
    <Shell>
      <Audio src={staticFile("audio/voiceover2.mp3")} />
      {/* Music disabled: public/audio/music.mp3 is not in the repo. Re-enable by uploading music.mp3 and uncommenting the next line. */}
      {/* <Audio src={staticFile("audio/music.mp3")} volume={0.15} /> */}
      <Logo />
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 36, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Kinetic text="ATS ate my resume." />
          <Caption>It never reached a human. Here&apos;s why.</Caption>
          {USE_HUMAN ? <HumanSlot size={280} /> : <Mascot size={280} mood="worried" />}
        </AbsoluteFill>
      </Sequence>

      <Sequence from={150} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn delay={0}>
            <div style={{ background: "#fff", border: "1px solid #E5EAE6", borderRadius: 20, padding: 28 }}>
              <div style={{ fontSize: 30, fontWeight: 800, color: "#17251F" }}>Resume → ATS → Recruiter</div>
              <div style={{ fontSize: 28, color: "#64748B", marginTop: 8, lineHeight: 1.4 }}>
                ATS scans for exact job keywords in under a second. Missing keywords = auto-reject.
              </div>
              {/* Shrinking funnel bars — 100 → 25 → 2 */}
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ height: 22, width: "100%", background: GREEN, borderRadius: 999 }} />
                <div style={{ height: 22, width: "25%", background: "#F59E0B", borderRadius: 999 }} />
                <div style={{ height: 22, width: "4%", background: "#DC2626", borderRadius: 999 }} />
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={20}>
            <BigNumber value="75%" label="filtered out before a human sees them" color="#DC2626" />
          </FadeIn>
          <FadeIn delay={40}>
            <Caption>Generic resume ≠ job description. That gap is the rejection.</Caption>
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={750} durationInFrames={600}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column" }}>
          <FadeIn>
            <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.15, color: "#17251F", textAlign: "center" }}>
              Before / After
              <br />
              <span style={{ color: GREEN }}>STAR rewrite</span>
            </div>
          </FadeIn>
          <FadeIn delay={20}>
            <div style={{ background: "#FEE2E2", borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#991B1B" }}>BEFORE — vague</div>
              <div style={{ fontSize: 28, color: "#252B28", marginTop: 6 }}>“Responsible for product features.”</div>
            </div>
          </FadeIn>
          <FadeIn delay={40}>
            <div style={{ background: "#DCFCE7", borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: GREEN }}>AFTER — STAR, real experience preserved</div>
              <div style={{ fontSize: 28, color: "#252B28", marginTop: 6 }}>
                “Shipped 14 features with clear results — same experience, clearer story.”
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={55}>
            <MascotBubble text="Same experience. Clearer story. That's the fix." mood="happy" size={180} />
          </FadeIn>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={1350} durationInFrames={450}>
        <AbsoluteFill style={{ justifyContent: "center", gap: 28, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <FadeIn>
            <Caption>
              Check your resume against <b>90+ real US job descriptions</b> — see the missing keywords in 2 minutes.
            </Caption>
          </FadeIn>
          {USE_HUMAN ? <HumanSlot size={200} /> : <Mascot size={220} mood="happy" />}
          <CtaBar />
          <div style={{ fontSize: 26, color: "#64748B" }}>Free Career GPS Report • crafture.me</div>
        </AbsoluteFill>
      </Sequence>
    </Shell>
  );
};
