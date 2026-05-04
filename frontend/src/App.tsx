import { useEffect, useState } from 'react';
import { INCREMENT_Button, DECREMENT_Button } from './counter';
import { NavBar } from './navbar';
import { RaimbowMode } from './raimbow';
import { SERVER_Buton } from './server_buton';
import './App.css'

const apiUrl = (import.meta as any).env.VITE_API_URL;
console.log("apiurl = ",apiUrl);


function App() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState("null");
  const [bool, setBool] = useState(false);
    useEffect(() => {
    fetch(`${apiUrl}/api/hello`)
      .then((response) => response.json())
      .then((json) => {setData(json.message);})
      .catch((error) => console.log("Erreur: fetch /api/hello: ", error));
    }, []);

  return (
    <>
    {
      <div className="app-container">
        <NavBar />
      </div>
    }
     {
      <section id = "title_center">
        <p>Milin project</p>
      </section>
     }
    {
      <section id = "center">
      <DECREMENT_Button count={count}  setCount={setCount}/>
      <p>{count}</p>
      <INCREMENT_Button count={count} setCount={setCount}/>
      </section>
    }
    {
      <section>
      <RaimbowMode/>
      <SERVER_Buton bool={bool} setBool={setBool} apiUrl={apiUrl}/>
      </section>
    }
    </>
  )
}

export default App
