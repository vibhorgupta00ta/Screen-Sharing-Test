import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      alert("Your browser does not support screen sharing.");
      return;
    }
    navigate("/screen-test");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-gray-50">
      <h1 className="text-4xl font-bold">
        Screen Share Test App
      </h1>

      <Button onClick={handleStart}>
        Start Screen Test
      </Button>
    </div>
  );
}