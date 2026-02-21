import { useEffect, useRef } from "react";

export default function ScreenPreview({ stream }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      className="w-full max-w-4xl rounded-xl border shadow-lg"
    />
  );
}