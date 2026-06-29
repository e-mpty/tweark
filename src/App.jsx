import './App.css';
import {RiHeartFill, RiGoogleFill, RiMoneyDollarBoxFill, RiNumbersLine} from '@remixicon/react';
import { Camera } from 'lucide-react';





function App() {
  let count = 0;
  const name = "Aura";
  return (
    <div className="flex flex-col gap-2  h-screen items-center justify-center bg-base-100 ">
      <hr className='border-base-300 w-full'/>
      <h1 className="font-triller text-9xl text-base-content">
        QUANTIC-{count}
      </h1>
      <div className="flex p-4 gap-4 items-center justify-center p-base-italic border border-base-300 text-neutral-content bg-base-200 hover:cursor-pointer">
        <RiHeartFill 
        size={24}
        className='text-error'
        />
        
        Learning how to<p className="p-bold text-info">code</p>in reactjs
        
        <Camera size={24} className='text-secondary-content'/>
      </div>
      <input type="text" name="text" id="text" className='input p-base' />

      <div className="aura">
        <button className="btn border-0">My {name} 
          <RiMoneyDollarBoxFill size={24} className='text-base-content'/>
        </button>
      </div>
      <hr className='border-base-300 w-full'/>
    </div>
  )
}

export default App
