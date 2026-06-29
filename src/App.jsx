import "./App.css";
import {
  RiHeartFill,
  RiGoogleFill,
  RiMoneyDollarBoxFill,
  RiNumbersLine,
} from "@remixicon/react";
import { Camera } from "lucide-react";
import { useState } from "react";

function App() {
  let [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  const Increment = () => {
    //I can
    setCount(count + 1);
  };

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const n = new FormData(e.target);
    console.log("The form data is:", n);
  };

  const [checked, setChecked] = useState(true);
  const handlChecked = () => {
    setChecked(!checked);
  };
  return (
    <div className="flex flex-col gap-2  h-screen items-center justify-center bg-base-100 ">
      <hr className="border-base-300 w-full" />
      <h1 className="font-triller text-9xl text-base-content">
        QUANTIC-{count}
      </h1>
      <div className="flex p-4 gap-4 items-center justify-center p-base-italic border border-base-300 text-neutral-content bg-base-200 hover:cursor-pointer">
        <RiHeartFill size={24} className="text-error" />
        Learning {name} how to<p className="p-bold text-info">code</p>in reactjs
        <Camera size={24} className="text-secondary-content" />
      </div>
      <button onClick={Increment} className="btn border-0">
        Click Me
        <RiMoneyDollarBoxFill size={24} className="text-base-content" />
      </button>
      {/*Control fill */}

      <form
        action="#"
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 items-start justify-center border border-base-300 p-4"
      >
        <input
          type="text"
          name="text"
          id="text"
          className="input border p-base"
          value={name}
          onChange={handleChange}
        />
        Accept the conditions
        <input
          type="checkbox"
          onChange={handlChecked}
          checked={checked}
          className="checkbox border"
        />
        <div className={`${checked === true ? "aura" : ""} w-full`}>
          <button
            type="submit"
            disabled={!checked}
            className={`btn btn-primary w-full p-base`}
          >
            Submit form
          </button>
        </div>
      </form>
      <hr className="border-base-300 w-full" />
    </div>
  );
}

export default App;
