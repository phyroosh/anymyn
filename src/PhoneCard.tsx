import React from "react";
import { PhoneOutline } from "./PhoneOutline";
import { IPhoneItem } from "./timelineData";

interface PhoneCardProps {
  item: IPhoneItem;
  index: number;
  itemX: number;
  activeProgress: number; // 0 to 1
  springScale: number; // from spring
  nameOpacity: number;
  nameTranslateY: number;
  featureOpacity: number;
  featureTranslateY: number;
  isOverview: boolean;
}

export const PhoneCard: React.FC<PhoneCardProps> = ({
  item,
  itemX,
  activeProgress,
  springScale,
  nameOpacity,
  nameTranslateY,
  featureOpacity,
  featureTranslateY,
  isOverview,
}) => {
  // Era labeling
  const getEraBadge = () => {
    if (item.designType === "home-button") {
      if (item.year <= 2009) return "ORIGINAL ERA";
      if (item.year <= 2013) return "RETINA ERA";
      return "RETINA HD ERA";
    }
    if (item.designType === "notch") return "ALL-SCREEN ERA";
    return "DYNAMIC ISLAND ERA";
  };

  const isActive = activeProgress > 0.45;
  const markerColor = isActive ? "#2997ff" : "#475569";
  const glowShadow = isActive
    ? "drop-shadow(0 0 14px rgba(41, 151, 255, 0.75))"
    : "none";

  return (
    <div
      style={{
        position: "absolute",
        left: itemX,
        top: 0,
        width: 380,
        height: 1080,
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif",
      }}
    >
      {/* 1. Phone Outline Area (Top: ~160px to ~540px) */}
      <div
        style={{
          marginTop: 155,
          scale: springScale,
          transformOrigin: "center bottom",
          opacity: Math.max(0.35, springScale),
        }}
      >
        <PhoneOutline
          designType={item.designType}
          year={item.year}
          activeProgress={activeProgress}
          width={180}
          height={360}
        />
      </div>

      {/* 2. Vertical Connector Line from Phone bottom to Timeline Rail */}
      <div
        style={{
          width: 2,
          height: 70,
          background: isActive
            ? "linear-gradient(180deg, #2997ff 0%, #38bdf8 100%)"
            : "linear-gradient(180deg, rgba(71,85,105,0.4) 0%, rgba(51,65,85,0.8) 100%)",
          opacity: Math.min(1, springScale * (isActive ? 1 : 0.5)),
          boxShadow: isActive ? "0 0 8px #2997ff" : "none",
        }}
      />

      {/* 3. Timeline Marker Node on the horizontal rail (at Y ~585) */}
      <div
        style={{
          position: "relative",
          width: 24,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          scale: Math.max(0.2, springScale),
        }}
      >
        {/* Pulsing outer ring when active */}
        {isActive && (
          <div
            style={{
              position: "absolute",
              width: 28,
              height: 28,
              borderRadius: "50%",
              border: "1.5px solid #2997ff",
              opacity: activeProgress,
              boxShadow: "0 0 12px #2997ff",
            }}
          />
        )}
        {/* Center dot */}
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: isActive ? "#ffffff" : markerColor,
            border: `2px solid ${isActive ? "#2997ff" : "#334155"}`,
            boxShadow: isActive ? "0 0 10px #2997ff" : "none",
          }}
        />
      </div>

      {/* 4. Year Badge (Directly below Marker node) */}
      <div
        style={{
          marginTop: 12,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          scale: Math.max(0.1, springScale),
        }}
      >
        <div
          style={{
            fontSize: isOverview ? 54 : 30,
            fontWeight: 800,
            color: isActive ? "#2997ff" : isOverview ? "#38bdf8" : "#64748b",
            letterSpacing: isOverview ? "0.08em" : "0.06em",
            filter: glowShadow,
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          {item.year}
        </div>

        {/* Era Tag Pill (Hidden in overview to prevent text overlapping) */}
        {!isOverview && (
          <div
            style={{
              marginTop: 10,
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: isActive ? "#38bdf8" : "#475569",
              padding: "3px 10px",
              borderRadius: 12,
              backgroundColor: isActive
                ? "rgba(41, 151, 255, 0.12)"
                : "rgba(15, 23, 42, 0.4)",
              border: `1px solid ${
                isActive ? "rgba(41, 151, 255, 0.35)" : "rgba(51, 65, 85, 0.3)"
              }`,
              opacity: nameOpacity,
              whiteSpace: "nowrap",
            }}
          >
            {getEraBadge()}
          </div>
        )}
      </div>

      {/* 5. Model Name and Key Feature Card */}
      {!isOverview && (
        <div
          style={{
            marginTop: 16,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            width: 360,
          }}
        >
          {/* Model Name */}
          <div
            style={{
              opacity: nameOpacity,
              transform: `translateY(${nameTranslateY}px)`,
              fontSize: 38,
              fontWeight: 700,
              color: isActive ? "#ffffff" : "#94a3b8",
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
              whiteSpace: "nowrap",
              textShadow: isActive ? "0 2px 20px rgba(0, 0, 0, 0.9)" : "none",
            }}
          >
            {item.model}
          </div>

          {/* Key Feature */}
          <div
            style={{
              marginTop: 10,
              opacity: featureOpacity,
              transform: `translateY(${featureTranslateY}px)`,
              display: "flex",
              alignItems: "center",
              gap: 8,
              maxWidth: 320,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                backgroundColor: "#2997ff",
                boxShadow: "0 0 6px #2997ff",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: 18,
                fontWeight: 500,
                color: isActive ? "#e2e8f0" : "#64748b",
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
              }}
            >
              {item.feature}
            </span>
          </div>

          {/* Specs Subtitle (Screen size & Chip) */}
          <div
            style={{
              marginTop: 12,
              opacity: featureOpacity * 0.85,
              fontSize: 14,
              color: "#64748b",
              fontWeight: 500,
              letterSpacing: "0.02em",
            }}
          >
            {item.screenSize} • {item.chip}
          </div>
        </div>
      )}
    </div>
  );
};
