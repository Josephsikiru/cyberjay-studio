import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand/colors";
import { Title } from "../components/Title";
import { Subtitle } from "../components/Subtitle";

export const ExplainScene = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: "80px",
      }}
    >
      <Title
        text="Not directly."
        size={100}
      />

      <Subtitle
        text="Hackers can't simply see your Wi-Fi password because they connect to your network."
      />
    </AbsoluteFill>
  );
};