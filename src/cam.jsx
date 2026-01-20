import { useEffect, useRef, useState } from "react"
import { useNavigate } from 'react-router-dom'
import Webcam from 'react-webcam'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import VolumeCheck from './volume'


function Cam() {
    const nav = useNavigate();
    const videoConstraints = {
      width: 1280,
      height: 720,
      facingMode: "user"
    };
    const {
        transcript,
        listening,
        resetTranscript,
        browserSupportsSpeechRecognition
    } = useSpeechRecognition();

    function onOff() {
        if (listening) {
            SpeechRecognition.stopListening();
        } else {
            SpeechRecognition.startListening({ continuous: true });
        }
    }
  if (!browserSupportsSpeechRecognition) {
    return <span>Your browser doesn't support speech recognition :(</span>;
  }

  return (
    <>
    <nav>
         <img class="logo" src="src/assets/logo- transparent.png" />
         <div class="links">
           <a href="/home">Home</a>
           <a class="active" href="/cam">Start Hearing</a>
           <a href="https://github.com/miminal-js/software-dev-tsa-26" target="_blank" >Source Code</a>
         </div>
       </nav>
      <div class="video" >
        <h1>Hear over here!</h1>
        <div class="mic-left">
            <img src = "src/assets/microphone-342.svg" width="30" height="30" />
            <p>{listening ? 'Listening...' : 'Click "Start" to Start Listening'}</p>
        </div>
        <Webcam class="cam" audio={false} videoConstraints={videoConstraints} />
        <br />
       </div>
       <VolumeCheck />
       <div class="transcript">
            <button onClick={onOff}>{listening ? 'Stop' : 'Start'}</button>
             <p class="bubble">{transcript}</p>
             <button onClick={resetTranscript}>Clear Transcript</button>
           </div>
    </>
  )
}

export default Cam
