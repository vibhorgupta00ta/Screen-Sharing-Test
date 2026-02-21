import useScreenShare from "../hooks/useScreenShare";
import Button from "../components/Button";
import ScreenPreview from "../components/ScreenPreview";
import StatusMessage from "../components/StatusMessage";
import { useNavigate } from "react-router-dom";

export default function ScreenTest() {
  const navigate = useNavigate();
  const {
    status,
    stream,
    settings,
    errorMessage,
    startScreenShare,
  } = useScreenShare();

  return (
    <div className="min-h-screen p-6 flex flex-col items-center gap-6 bg-white">
      <h2 className="text-3xl font-semibold">Screen Test</h2>

      {status === "idle" && (
        <Button onClick={startScreenShare}>
          Start Sharing
        </Button>
      )}

      {status === "requesting" && (
        <StatusMessage text="Requesting permission..." />
      )}

      {status === "active" && (
        <>
          <StatusMessage
            text="Screen Stream Active"
            type="success"
          />

          <ScreenPreview stream={stream} />

          {settings && (
            <div className="text-sm bg-gray-100 p-4 rounded-lg">
              <p>Resolution: {settings.width} x {settings.height}</p>
              <p>Frame Rate: {settings.frameRate}</p>
              <p>Display Type: {settings.displaySurface}</p>
            </div>
          )}
        </>
      )}

      {(status === "denied" ||
        status === "cancelled" ||
        status === "error" ||
        status === "ended" ||
        status === "unsupported") && (
        <>
          <StatusMessage
            text={
              errorMessage ||
              "Screen sharing stopped."
            }
            type="error"
          />

          <div className="flex gap-4">
            <Button onClick={startScreenShare}>
              Retry Screen Test
            </Button>

            <Button onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </>
      )}
    </div>
  );
}