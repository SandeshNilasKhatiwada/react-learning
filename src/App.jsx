import { useRef } from "react";
import "./App.css";

function App() {
  const inputElement = useRef(null);
const focusInput = () =>{
  inputElement.current.focus()
  inputElement.current.value = "Sandesh Name "
}
  return (
    <div>
      <input type="text" ref={inputElement} />
      <button onClick={()=> focusInput()}>Focus & Write Code</button>
    </div>
  );
}

export default App;
