import React from 'react';
import './App.css';
import bortSampson from './assets/bort-sampson.jpg';

function Header(props) {
  console.log(props)
  return (
    <header>
      <h1>The page</h1>
      <h3> is my anti-{props.subject} page</h3>
      <p>I think Interpol is pretty neat</p>
    </header>
  )
}

const names = [
  "Barclay",
  "Barry",
  "Bert",
  "Bort"
];

const nameObj = names.map((it, i) => ({
  id:i,
  name:it
}));

function Main({items}){
  return(<main>
    <img src={bortSampson} height={200} width={500} alt="Irish mural"></img>
    <ul>
      {items.map((item)=>(
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  </main>);
}

function App() {
  //const [count, setCount] = useState(0)
  let heretics = "ninjas";

  return (
    <React.Fragment>
  <Header subject={heretics}/>
  <label>Write your manifesto here!</label>
  <input type='text'></input>
  <Main items={nameObj}/>
  </React.Fragment>);
}

export default App
