export async function startAudioProcessing(callback) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(stream);

  const analyser = audioContext.createAnalyser();
  analyser.fftSize = 256;
  source.connect(analyser);

  const dataArray = new Uint8Array(analyser.frequencyBinCount);

  function process() {
    analyser.getByteTimeDomainData(dataArray);

    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      const value = (dataArray[i] - 128) / 128;
      sum += value * value;
    }
    const rms = Math.sqrt(sum / dataArray.length);

    // amplificamos bastante la señal
    let mouthOpen = rms * 25; // prueba con 20–40 si quieres
    if (mouthOpen > 1) mouthOpen = 1;

    // console.log para ver que sí cambia
    // console.log("rms:", rms.toFixed(4), "mouthOpen:", mouthOpen.toFixed(2));

    callback(mouthOpen);

    requestAnimationFrame(process);
  }

  process();
}
