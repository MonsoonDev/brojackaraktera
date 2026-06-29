import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProgressBar from './components/ProgressBar/ProgressBar'

function App() {
  const [text, setText] = useState("")
console.log(text);
const max = 30;
const warninglimit = 20;
let duzina = text.length;
  const iswarning = duzina > warninglimit;
  const iserror = duzina === max;

  function handleChange (event) {
const value = event.target.value;
if (value.length <= max) {
  setText(value)

}


  }
  return (
    <>
    <div>
      <label>
        Text:
      <input type = "text" maxLength = {30} onChange= {handleChange}></input>
      <p>Iskucali ste {text.length}/30</p>
      <p>Obaveštenja:</p>
      {iswarning
      && (

        <div style = {{color: "orange"}}>
          <p >Warning: Premaseno 20 karaktera. </p>
        </div>
      )} 
      {iserror
      && (
        <div style = {{color: "red"}}>
          <p>Error: Popunjeno je 30 karaktera.</p>
        </div>
      )}
      </label>
      
    </div>
    <div>
      <ProgressBar value = {(text.length / 30)*100} />
    </div>
    </>
      
  )
}


export default App
