import { Sequence } from "remotion";
import { IntroScene } from "./scenes/IntroScene";
import { HookScene } from "./scenes/HookScene";
import { ExplainScene } from "./scenes/ExplainScene";
import { DemoScene } from "./scenes/DemoScene";
import { KeyTakeawayScene } from "./scenes/KeyTakeawayScene";
import { OutroScene } from "./scenes/OutroScene";

export const Video = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={90}>
        <IntroScene />
      </Sequence>

      <Sequence from={90} durationInFrames={90}>
        <HookScene />
      </Sequence>

      <Sequence from={180} durationInFrames={180}>
        <ExplainScene />
      </Sequence>

      <Sequence from={360} durationInFrames={180}>
        <DemoScene />
      </Sequence>

      <Sequence from={540} durationInFrames={120}>
        <KeyTakeawayScene />
      </Sequence>

      <Sequence from={660} durationInFrames={90}>
        <OutroScene />
      </Sequence>
    </>
  );
};