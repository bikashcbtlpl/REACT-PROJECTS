// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   function increase() {
//     setCount(count + 1);
//   }

//   function decrease() {
//     setCount(count - 1);
//   }

//   function reset() {
//     setCount(0);
//   }

//   return (
//     <div className="counter">
//       <h1>Count: {count}</h1>

//       <button onClick={increase}>+</button>
//       <button onClick={decrease}>-</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

import { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "INCREASE":
      return { count: state.count + 1 };

    case "DECREASE":
      return { count: state.count - 1 };

    case "RESET":
      return { count: 0 };

    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="counter">
      <h1>Count: {state.count}</h1>

      <button onClick={() => dispatch({ type: "INCREASE" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "DECREASE" })}>
        -
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </div>
  );
}

export default Counter;