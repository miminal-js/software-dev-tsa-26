import { useEffect, useRef, useState } from "react";

function VolumeCheck() {
  const [volume, setVolume] = useState(0);
  const [alarmDetected, setAlarmDetected] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      const audioContext = new AudioContext();
      const mic = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      mic.connect(analyser);

      const tick = () => {
        analyser.getByteFrequencyData(dataArray);
        const avg =
          dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setVolume(avg);

        if (avg > 90) {
          setAlarmDetected(true);
          setShowPopup(true);
        }

        requestAnimationFrame(tick);
      };

      tick();
      audioRef.current = audioContext;
    });

    return () => audioRef.current?.close?.();
  }, []);

  return (
    <div>
      {showPopup && (
        <div className="sound-popup">
          <h2>Loud Sound Detected</h2>
          <p>This could mean that someone is yelling, an alarm is going off, a door slammed, or anything else, including these scenarios:</p>
          <ul>
          <li>You are at an <b>event</b> such as a party where multiple people are conversing loudly</li>
          <li>You are at a <b>concert</b> where music is being played at a loud volume</li>
          <li>You're in a situation where multiple people are conversing, which may lead to a louder volume being reached</li>
          </ul>
          <p>Either way, please be careful; something may be happening around you! Most of the time, loud noises aren't normal.</p>
          <button onClick={() => setShowPopup(false)}>OK</button>
        </div>
      )}
    </div>
  );
}

export default VolumeCheck;
