import { useState } from "react";
function CounterApp({ name }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Hey {name}!, we just built an Amazing Counter App</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <span> {count} </span>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}
export default CounterApp;