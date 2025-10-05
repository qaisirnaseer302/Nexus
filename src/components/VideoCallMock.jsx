import React, { useRef, useState } from "react";

export default function VideoCallMock() {
  const localRef = useRef();
  const remoteRef = useRef();
  const [inCall, setInCall] = useState(false);
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);

  const startCall = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localRef.current.srcObject = stream;
    // For mock: mirror local to remote as demo
    remoteRef.current.srcObject = stream;
    setInCall(true);
  };
  const endCall = () => {
    const s = localRef.current.srcObject;
    if (s) s.getTracks().forEach(t => t.stop());
    localRef.current.srcObject = null;
    remoteRef.current.srcObject = null;
    setInCall(false);
  };

  return (
    <div>
      <div style={{display:"flex", gap:8}}>
        <video ref={localRef} autoPlay muted style={{width:240, height:160}}/>
        <video ref={remoteRef} autoPlay style={{width:240, height:160}}/>
      </div>
      <div>
        {!inCall ? <button onClick={startCall}>Start Call</button> : <button onClick={endCall}>End Call</button>}
        <button onClick={()=>setCameraOn(v=>!v)}>{cameraOn ? "Disable Video" : "Enable Video"}</button>
        <button onClick={()=>setMicOn(v=>!v)}>{micOn ? "Mute" : "Unmute"}</button>
      </div>
    </div>
  );
}