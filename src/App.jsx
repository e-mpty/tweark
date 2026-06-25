import './App.css';
import {RiHeartFill, RiDrinksLine} from '@remixicon/react';
import { Camera, Coffee} from 'lucide-react';
function App() {
  return (
    <div className="flex flex-col gap-2 p-4 h-screen items-center justify-center bg-background">
      <h1 className="font-triller text-7xl text-primary">QUANTIC3</h1>
      <div className="flex p-4 gap-4 items-center justify-center p-base-italic border border-border text-foreground bg-muted rounded">
        <RiHeartFill 
        size={24}
        className='text-foreground'
        />
        <RiDrinksLine size={24} className='text-foreground'/>
        Cleaning up for <p className="p-bold ">simple</p> understanding
        <Coffee size={24} className='text-foreground'/>
        <Camera size={24} className='text-foreground'/>
      </div>
    </div>
  )
}

export default App
