import React from "react";
import { Composition } from "remotion";
import { CraftureVideo1 } from "./videos/Video1";
import { CraftureVideo2 } from "./videos/Video2";
import { CraftureVideo3 } from "./videos/Video3";
import { CraftureVideo4 } from "./videos/Video4";

// Portrait 1080x1920, 30fps, 60 seconds = 1800 frames each
export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="CraftureVideo1"
        component={CraftureVideo1}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CraftureVideo2"
        component={CraftureVideo2}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CraftureVideo3"
        component={CraftureVideo3}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CraftureVideo4"
        component={CraftureVideo4}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
