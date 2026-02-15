import Counter from './counter';
import './App.css'
import Batsman from './batsman';

function App() {
  //normal function for btn
  function handleClick(){
    alert('I am clicked')
  }
  //arrow func for btn
  const handleClick2 = ()=>{
    alert(' I am clicked2 ')
  }
  const handleAdd5 =(num)=>{
    const newNum =num +5;
    alert(newNum);
  }
  return (
    <>
      
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      
      
      {/* <button>Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>Click Me</button>
      <button onClick={()=>alert('clicked 3')}>Click Me</button>
      <button onClick={()=>handleAdd5(20)}>click add 5</button>

    </>
  )
}

export default App
