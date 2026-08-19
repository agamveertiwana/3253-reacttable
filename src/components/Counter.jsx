import React from 'react'
import { useState } from 'react'

function Counter() {

    const [count, setCount]= useState(0)

    function Increment(){
        setCount(count+1)
    }
    function decrement() {
    setCount(count - 1);
}
function increaseBy5() {
        setCount(count + 5);
    }

  return (
    <div>
        <p>{count}</p>
        <button onClick={Increment}>Increment</button>
        <button onClick={decrement}>Dncrement</button>
        <button onClick={increaseBy5}>Increase by 5</button>
    </div>
  )
}

export default Counter
Counter.jsx