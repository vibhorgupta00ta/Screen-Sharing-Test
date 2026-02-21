import { useState, useEffect, useCallback } from "react";

export default function useScreenShare() {
  const [status, setStatus] = useState("idle");
  const [stream, setStream] = useState(null);
  const [settings, setSettings] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const startScreenShare = useCallback(async () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setStatus("unsupported");
      return;
    }

    try {
      setStatus("requesting");

      const mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: { ideal: 30 } },
        audio: false,
      });

      const track = mediaStream.getVideoTracks()[0];
      const trackSettings = track.getSettings();

      setSettings(trackSettings);
      setStream(mediaStream);
      setStatus("active");

      track.onended = () => {
        stopScreenShare();
      };

    } catch (err) {
      if (err.name === "NotAllowedError") {
        setStatus("denied");
        setErrorMessage("Permission denied.");
      } else if (err.name === "AbortError") {
        setStatus("cancelled");
        setErrorMessage("User cancelled screen picker.");
      } else {
        setStatus("error");
        setErrorMessage("Unknown error occurred.");
      }
    }
  }, []);

  const stopScreenShare = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setStream(null);
    setStatus("ended");
  }, [stream]);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    status,
    stream,
    settings,
    errorMessage,
    startScreenShare,
  };
}