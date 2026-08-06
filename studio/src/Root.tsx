import { Composition } from "remotion";
import { Video } from "./Video";

export const RemotionRoot = () => {
  return (
    <Composition
      id="CyberJayVideo"
      component={Video}
      durationInFrames={750}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};