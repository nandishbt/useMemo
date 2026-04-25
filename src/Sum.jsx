import React from 'react'

const Sum = React.memo(({number}) => {

    const calculate = () =>{
        let sum = 0;
        for(let i=0; i<=number; i++){
            sum += i;
        }
        
        return sum;
    }

    const sum = calculate();

    console.log("Sum render");
    
  return (
    <div>Sum: {sum}</div>
  )
})

export default Sum