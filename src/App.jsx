import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  function increasebyone(){
    console.log(count);
   if(count <= 99){
     setCount(count+1);
   }
  }

  function decreasebyone(){
    if(count >= 1){
      setCount(count-1);
    }
      
  }
   
  function increasebyfive(){
    if(count <= 95){
      setCount(count+5);
    }
  }

  function Downbyfive(){
    if(count >= 5){
      setCount(count-5);
    }
  }


  return (
    <> 
      <h1> Count based project </h1>

    <div id='container'>
        <h1>{count}</h1>

       <button onClick={increasebyone}>Increase 1</button>
       <button onClick={decreasebyone}>Decrease 1</button>
       <button onClick={increasebyfive}>Jump by 5</button>
       <button onClick={Downbyfive}>Down by 5</button>
    </div>
      

    </>
  )
}

export default App
