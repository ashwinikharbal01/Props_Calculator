import Add from "./Add"
import Div from "./Div"
import Mul from "./Mul"
import Sub from "./Sub"



function Calculator() {
  return (
    <>
    <Add num1={10} num2={20}/>
    <Sub num1={80} num2={30}/>
    <Mul num1={9} num2={8}/>
    <Div num1={100} num2={10}/>
    
    </>
  )
}

export default Calculator