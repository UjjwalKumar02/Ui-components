import { useRef } from "react";

function OtpInputBox({ length }) {
  const reference = useRef([]);

  // Creates a array starting from 0 to length-1
  let arr = Array.from({ length }, (_, i) => i);

  function goBack(num) {
    if (num > 0) reference.current[num - 1].focus();
  }

  return (
    <div className="h-screen flex justify-center items-center">
      {arr.map((index) => (
        <div className="flex" key={index}>
          <input
            type="text"
            maxLength={1}
            ref={(e) => (reference.current[index] = e)}
            onInput={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              e.target.value = value;

              if (value && reference.current[index + 1]) {
                reference.current[index + 1].focus();
              }
            }}
            onKeyUp={(e) => {
              if (e.key == "Backspace" && !e.target.value) goBack(index);
            }}
            className="w-10 h-10 outline-none rounded-xl bg-blue-100 p-4 m-2"
          />
        </div>
      ))}
    </div>
  );
}

export default OtpInputBox;
