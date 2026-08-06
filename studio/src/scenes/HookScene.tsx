import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand/colors";
import { Title } from "../components/Title";
import { Subtitle } from "../components/Subtitle";

export const HookScene = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Title
  text="Can hackers see your Wi-Fi password?"
  size={80}
/>
      <Subtitle text="The answer might surprise you..." />
    </AbsoluteFill>
  );
};