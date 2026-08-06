import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand/colors";
import { Title } from "../components/Title";
import { Subtitle } from "../components/Subtitle";

export const KeyTakeawayScene = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <Title
        text="Key Takeaway"
        size={80}
      />

      <Subtitle
        text="Being connected to your Wi-Fi doesn't automatically let someone see your password."
      />
    </AbsoluteFill>
  );
};