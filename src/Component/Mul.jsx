

import React from 'react'
import Result from './Result';

function Mul(pro) {

  function mul() {
    
    return pro.num1 * pro.num2;

  }


  return (
    <>
    
    <h2>Multiplication</h2>
    <Result result={mul()}/>
    
    </>
  )
}

export default Mul