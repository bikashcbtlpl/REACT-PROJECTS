import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current.focus();
  }

  return (
    <div className="focus-container">
      <input
        type="text"
        ref={inputRef}
        placeholder="Click button to focus me"
      />

      <br />

      <button onClick={handleFocus}>
        Focus Input
      </button>
    </div>
  );
}

export default FocusInput;
