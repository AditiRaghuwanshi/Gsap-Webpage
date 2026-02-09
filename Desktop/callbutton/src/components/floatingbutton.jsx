import React, { useEffect, useState } from "react";
import EnquiryForm from "./EnquiryForm";
import { IoCall } from "react-icons/io5";
import useSticky from "../hooks/use-sticky";
import { registerGlobalFormSetter } from "./formState";

const FloatingActionButton = (
  {
    isFormOpen,
    setIsFormOpen,
  }
) => {
 
  const [isMobile, setIsMobile] = useState(false);
  const { sticky } = useSticky();

  // ✅ Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    registerGlobalFormSetter(setIsFormOpen);
  }, []);

  // ✅ Responsive dynamic styles
  const baseSize = isMobile ? 60 : 80;
  const buttonSize = isMobile ? 60 : 60;
  const rightPos = isMobile ? 96 : 110;
  const bottomPos = isMobile ? 25 : 30;

  // ✅ RINGS KI POSITIONING - Button ke center ke saath align
  const ringBottomOffset = isMobile ? -25 : -10; // Button se kitna upar/neeche
  const ringRightOffset = isMobile ? -95 : -29; // Button se kitna left

  return (
    <div className={`fab-container ${!isFormOpen && sticky ? "active" : ""}`}>
      {/* Layer 1 - Darkest */}
      {!isMobile && isFormOpen !== true && (
        <div
          style={{
            position: "relative",
            bottom: `${bottomPos + ringBottomOffset}px`,
            right: `${rightPos + ringRightOffset}px`,
            width: `${baseSize}px`,
            height: `${baseSize}px`,
            borderRadius: "50%",
            backgroundColor: "rgba(51, 223, 91, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "pulseRing1 2s infinite cubic-bezier(0.4, 0, 0.6, 1)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        ></div>
      )}

      {/* Layer 2 */}
      {!isMobile && isFormOpen !== true && (
        <div
          style={{
            position: "fixed",
            bottom: `${bottomPos + ringBottomOffset}px`,
            right: `${rightPos + ringRightOffset}px`,
            width: `${baseSize}px`,
            height: `${baseSize}px`,
            borderRadius: "50%",
            backgroundColor: "rgba(51, 223, 91, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation:
              "pulseRing2 2s infinite cubic-bezier(0.4, 0, 0.6, 1) 0.3s",
            zIndex: 1,
            pointerEvents: "none",
          }}
        ></div>
      )}

      {/* Layer 3 */}
      {!isMobile && isFormOpen !== true && (
        <div
          style={{
            position: "fixed",
            bottom: `${bottomPos + ringBottomOffset}px`,
            right: `${rightPos + ringRightOffset}px`,
            width: `${baseSize}px`,
            height: `${baseSize}px`,
            borderRadius: "50%",
            backgroundColor: "rgba(51, 223, 91, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation:
              "pulseRing3 2s infinite cubic-bezier(0.4, 0, 0.6, 1) 0.6s",
            zIndex: 1,
            pointerEvents: "none",
          }}
        ></div>
      )}

      {/* Layer 4 */}
      {!isMobile && isFormOpen !== true && (
        <div
          style={{
            position: "fixed",
            bottom: `${bottomPos + ringBottomOffset}px`,
            right: `${rightPos + ringRightOffset}px`,
            width: `${baseSize}px`,
            height: `${baseSize}px`,
            borderRadius: "50%",
            backgroundColor: "rgba(51, 223, 91, 0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation:
              "pulseRing4 2s infinite cubic-bezier(0.4, 0, 0.6, 1) 0.9s",
            zIndex: 1,
            pointerEvents: "none",
          }}
        ></div>
      )}

      {/* Main Call Button - WITHOUT FIXED POSITION */}
      <button
        onClick={() => setIsFormOpen(!isFormOpen)}
        style={{
          // ❌ NO position: "fixed" here
          bottom: `${bottomPos}px`,
          right: `${rightPos}px`,
          width: `${buttonSize}px`,
          height: `${buttonSize}px`,
          borderRadius: "50%",
          backgroundColor: "#33df5b",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          boxShadow: "0 4px 15px rgba(51, 223, 91, 0.4)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        onMouseEnter={(e) => {
          if (!isMobile) {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.boxShadow =
              "0 6px 25px rgba(51, 223, 91, 0.6)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isMobile) {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow =
              "0 4px 15px rgba(51, 223, 91, 0.4)";
          }
        }}
      >
        <IoCall
          style={{ color: "white", fontSize: isMobile ? "22px" : "28px" }}
        />
      </button>

      {/* Smooth Layered Animations */}
      {isFormOpen !== true && isMobile != true && (
        <style>
          {`
          @keyframes pulseRing1 {
            0% { transform: scale(0.85); opacity: 0.5; }
            70% { transform: scale(1.4); opacity: 0.2; }
            100% { transform: scale(1.6); opacity: 0; }
          }

          @keyframes pulseRing2 {
            0% { transform: scale(0.85); opacity: 0.35; }
            70% { transform: scale(1.5); opacity: 0.15; }
            100% { transform: scale(1.75); opacity: 0; }
          }

          @keyframes pulseRing3 {
            0% { transform: scale(0.85); opacity: 0.22; }
            70% { transform: scale(1.6); opacity: 0.1; }
            100% { transform: scale(1.9); opacity: 0; }
          }

          @keyframes pulseRing4 {
            0% { transform: scale(0.85); opacity: 0.12; }
            70% { transform: scale(1.7); opacity: 0.05; }
            100% { transform: scale(2); opacity: 0; }
          }

          .fab-container .tooltip {
            opacity: 0;
            visibility: hidden;
            transform: translateX(10px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .fab-container:hover .tooltip {
            opacity: 1;
            visibility: visible;
            transform: translateX(0);
          }
        `}
        </style>
      )}

      {/* Form */}
      {isFormOpen && (
        <EnquiryForm isFormOpen={isFormOpen} setIsFormOpen={setIsFormOpen} />
      )}
    </div>
  );
};

export default FloatingActionButton;
