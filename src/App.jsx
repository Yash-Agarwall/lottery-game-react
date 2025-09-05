import './App.css'
import Lottery from './Lottery'
import { sum } from './helper';
// import Form from './Form';
function App() {
  
  // let winningCond = (ticket) => {
  //   return sum(ticket) === 15;
  // }

  return (
    <>
    {/* passing function as prop */}
      <Lottery n={4} winningCond= {winningCond}/>
      {/* <Form /> */}
    </>
  )
}

export default App
