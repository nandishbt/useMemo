import React, { useCallback, useMemo } from 'react'
import Sum from './Sum';
import Post from './Post';

const App = () => {
  const [count, setCount] = React.useState(0)
  const [number, setNumber] = React.useState(1000)

  const value = useMemo(() =>{
    console.log("Value function called");
    let total = 0;
    for(let i=0; i<10; i++){
      for(let j=0; j<number; j++){
        total += i + j;

      }

    }

    return total;
  },[number])  //function will be called only when number changes, 
  // if count changes this function will not be called 
  // and previous value will be returned from cache 


  const mtFun = useCallback(() => {
  console.log("mtFun called", count);
  },[count])  //function will be created only once and same function 
  // will be returned in every render until and unless dependencies change,
  



  const answer = value;

  console.log("App rendered");  //every time state changes app will re-render and this log will be printed in console

  const obj = useMemo(() => ({name: "John"}), []) //this will create a new object only once and return the same object reference in every render
  
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment count</button>

      <button onClick={() => setNumber(number + 10)}>Increment number</button>
      <Sum  number = {number}/>

      <h2>Value : {answer} </h2>

      <button onClick={mtFun}>Call mtFun</button>

      {/* <Post obj = {{name: "John"}}/> this will cause Post component to re-render every time App 
      component re-renders because we are passing a new object in every render, 
      even though the content of the object is same, but since it's a new object 
      reference, it will cause Post component to re-render.
       To avoid this we can use useMemo to memoize the object and pass the same object reference in every render 
       until and unless dependencies change. */}

      <Post obj = {obj}/> {/*this will not cause Post component to re-render every
       time App component re-renders because we are passing the same object reference in every render, 
       even though the content of the object is same, but since it's the same object reference, 
       it will not cause Post component to re-render. */}
    </div>
  )
}

export default App