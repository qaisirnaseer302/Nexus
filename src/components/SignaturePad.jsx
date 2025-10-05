import React, {useRef} from "react";
import SignaturePad from "react-signature-canvas";

export default function SignPad({onSave}) {
  const sigRef = useRef();
  const save = () => {
    const dataURL = sigRef.current.getTrimmedCanvas().toDataURL("image/png");
    onSave(dataURL);
  };
  return (
    <div>
      <SignaturePad ref={sigRef} canvasProps={{width:500, height:200, className:'sigCanvas'}} />
      <button onClick={()=>sigRef.current.clear()}>Clear</button>
      <button onClick={save}>Save Signature</button>
    </div>
  );
}
