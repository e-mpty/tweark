import './App.css';
import {RiHeartFill} from '@remixicon/react';
import { Camera, Coffee} from 'lucide-react';
function App() {
  return (
    <div className="flex text-2xl gap-4 items-center justify-center font-bold">
      <RiHeartFill 
      size={24}
      className='text-red-800'
      />
      Cleaning up
      <Coffee size={24} className='text-gray-700'/>
      <Camera size={24} className='text-blue-900'/>
    </div>
  )
}

export default App
