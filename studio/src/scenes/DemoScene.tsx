import { AbsoluteFill } from "remotion";
import { COLORS } from "../brand/colors";

export const DemoScene = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        gap: 50,
      }}
    >
      <div
        style={{
          fontSize: 110,
        }}
      >
        📶
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 40,
          fontSize: 90,
        }}
      >
        💻 ➜ 📡 ➜ 🌍
      </div>

      <div
        style={{
          color: COLORS.white,
          fontSize: 36,
          textAlign: "center",
          maxWidth: 850,
        }}
      >
        Your device sends encrypted data through your Wi-Fi router before it
        reaches the internet.
      </div>
    </AbsoluteFill>
  );
};