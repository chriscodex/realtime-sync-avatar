import { useEffect } from "react";
import { initThreeScene, updateMouth } from "./threeScene";
import { startAudioProcessing } from "./audioProcessor";

function App() {
  useEffect(() => {
    initThreeScene();

    startAudioProcessing((mouthOpen) => {
      updateMouth(mouthOpen);
    });
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        left: 0,
        right: 0,
        textAlign: "center",
        zIndex: 10,
        color: "#333",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        id="three-container"
        style={{
          width: "100vw",
          height: "100vh",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      ></div>
    </div>
  );
}

export default App;
