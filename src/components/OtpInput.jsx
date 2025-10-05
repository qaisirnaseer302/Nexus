import OtpInput from "react-otp-input";

function OTPPage({onVerify}) {
  const [value, setValue] = useState("");
  const verify = () => { if(value === "123456") onVerify(); else alert("Wrong OTP (for demo use 123456)"); }
  return (
    <div>
      <p>Enter the 6-digit code (demo: 123456)</p>
      <OtpInput value={value} onChange={setValue} numInputs={6} />
      <button onClick={verify}>Verify</button>
    </div>
  );
}
