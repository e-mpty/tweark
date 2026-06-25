import './App.css';
import {RiHeartFill, RiDrinksLine} from '@remixicon/react';
import { Camera, Coffee} from 'lucide-react';
function App() {
  return (
    <div className="flex pt-4 gap-4 items-center justify-center p-base-italic">
      <RiHeartFill 
      size={24}
      className='text-red-800'
      />
      <RiDrinksLine size={24} className='text-gray-800'/>
      Cleaning up for <p className="p-bold">simple</p> understanding
      <Coffee size={24} className='text-gray-700'/>
      <Camera size={24} className='text-blue-900'/>
    </div>
  )
}

export default App
