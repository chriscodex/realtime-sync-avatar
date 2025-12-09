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
      <h1>AI Avatar Lip-Sync Demo</h1>
      <p>Habla al micrófono y fíjate cómo se abre y cierra la boca.</p>
    </div>
  );
}

export default App;
