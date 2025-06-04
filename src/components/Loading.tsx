import type React from "react";
import "../styles/PortalLoader.css"; // Import the new CSS file

interface LoadingProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "white";
}

const Loading: React.FC<LoadingProps> = ({ size = "md", color = "primary" }) => {
  // The size and color props are not directly used by the new CSS-based loader
  // but can be adapted if different portal styles are needed for different sizes/colors.
  // For now, the portal animation is a fixed aesthetic.

  return (
    <div className="flex justify-center items-center">
      <div className="portal-loader">
        <div className="ring"></div>
        <div className="ring"></div>
        <div className="ring"></div>
        <div className="core"></div>
      </div>
    </div>
  );
};

export default Loading;