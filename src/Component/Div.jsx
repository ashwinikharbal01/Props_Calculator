
import React from 'react'
import Result from './Result';

function Div({num1 , num2}) {

  function div() {
    
    return num1 / num2;

  }
  return (
    <>
    
    <h2>Division</h2>

    <Result result={div()}/>
    </>
    
  )
}

export default Div