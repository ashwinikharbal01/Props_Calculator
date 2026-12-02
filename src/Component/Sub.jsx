

import React from 'react'
import Result from './Result';

function Sub({num1,num2}) {

  function sub() {
    
    return num1 - num2;
  }
  return (

    <>
    
    <h2>Subtraction</h2>
    <Result result={sub()}/>
    </>
    
    
  )
}

export default Sub