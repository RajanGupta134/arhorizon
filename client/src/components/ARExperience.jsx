import React, { useEffect, useState, useRef } from "react";

export default function ARExperience({ markerFile, onClose }) {
  const [visible, setVisible] = useState(false);
  const startTimeRef = useRef(null);

  useEffect(() => {
    startTimeRef.current = Date.now();

    const arTarget = document.querySelector("[mindar-image-target]");
    const video = document.getElementById("ar-video");

    const onTargetFound = () => {
      setVisible(true);
      if (video) video.play();
    };

    const onTargetLost = () => {
      setVisible(false);
      if (video) video.pause();
      if (startTimeRef.current) {
        const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
        onClose(timeSpent);
      } else {
        onClose(0);
      }
    };

    if (arTarget) {
      arTarget.addEventListener("targetFound", onTargetFound);
      arTarget.addEventListener("targetLost", onTargetLost);
    }

    return () => {
      if (arTarget) {
        arTarget.removeEventListener("targetFound", onTargetFound);
        arTarget.removeEventListener("targetLost", onTargetLost);
      }
    };
  }, [onClose, markerFile]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50">
      <a-scene
        mindar-image={`imageTargetSrc: ./${markerFile}; autoStart: true; uiLoading: no; uiError: no; uiScanning: no;`}
        color-space="sRGB"
        embedded
        renderer="colorManagement: true, physicallyCorrectLights"
        vr-mode-ui="enabled: false"
        device-orientation-permission-ui="enabled: false"
      >
        <a-assets>
          <video
            id="ar-video"
            src="/markers/demo.mp4"
            loop
            muted
            autoPlay
            webkit-playsinline="true"
            playsInline
            crossOrigin="anonymous"
            preload="auto"
          />
        </a-assets>
        <a-camera position="0 0 0" look-controls="enabled: false" />
        <a-entity mindar-image-target="targetIndex: 0">
          <a-plane
            src="#ar-video"
            position="0 0 0"
            width="1.6"
            height="0.9"
            visible={visible}
          />
        </a-entity>
      </a-scene>

      {/* CTA Button */}
      {visible && (
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 bg-white rounded-lg px-8 py-3 shadow-lg border flex flex-col items-center">
          <span className="mb-2 font-bold text-lg">Special Offer!</span>
          <a
            href="https://example.com/buy-now"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-6 py-2 rounded font-semibold hover:bg-green-700"
          >
            Buy Now
          </a>
        </div>
      )}

      {/* Close Button */}
      <button
        onClick={() => onClose(0)}
        className="absolute top-3 right-3 bg-gray-900 bg-opacity-80 text-white rounded px-3 py-1"
      >
        ✕ Close AR
      </button>
    </div>
  );
}
