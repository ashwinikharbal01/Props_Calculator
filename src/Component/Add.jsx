import Result from "./Result";




function Add({num1,num2}) {

    function add() {

        return num1 + num2;

    }
  return (
    <>
    <h2>Addition</h2>

    <Result result={add()}/>
    </>
  )
}

export default Add