import { useEffect } from 'react'
import './App.css'
import logo   from "./assets/img/logo1.png";
import icono0 from "./assets/img/icono-0.png";
import icono1 from "./assets/img/icono-1.png";
import icono2 from "./assets/img/icono-2.png";
import icono3 from "./assets/img/icono-3.png";

function App() {
 useEffect(() => {
  const script = document.createElement("script");
  script.src = "./js/index.js";
  script.async = true;
  setTimeout(() => {
    document.body.appendChild(script);
  }, 100);
  return () => {
    if (document.body.contains(script)) {
      document.body.removeChild(script);
    }
  };
}, []);
  return (
    <>
      <div className="main">
        <a href="./formulas.html"><button className="bot-2">formulas</button></a>
      </div>
      <h1>TERMODINAMICA</h1>
      <p className="contenedor-1">
        La termodinámica es una rama de la física que estudia las relaciones
        entre el calor, el trabajo, la energía y la temperatura. Es fundamental
        para entender cómo funcionan los sistemas físicos y es esencial en campos
        como la ingeniería, la química y la biología.
      </p>

      <div className="contenedor-2">
        <h4>Ley 0 (equilibrio termico)</h4>
        <img src={icono0} width="15%" height="auto" />
        <p>Si dos sistemas, A y B, están en equilibrio térmico...</p>
        <a href="../pages/ley_cero.html">
          <button className="bot-2">ingresar</button>
        </a>
      </div>

      <div className="contenedor-2">
        <h4>Ley 1 (Conservación de la Energía)</h4>
        <img src={icono1} width="25%" height="auto" />
        <p>Establece que la energía no se crea ni se destruye, solo se transforma.</p>
        <a href="../pages/ley_uno.html">
          <button className="bot-2">ingresar</button>
        </a>
      </div>

      <div className="contenedor-2">
        <h4>Ley 2 (Aumento de la Entropía)</h4>
        <img src={icono2} width="15%" height="auto" />
        <p>Establece que la dirección en la que fluye la energía es irreversible.</p>
        <a href="../pages/ley_dos.html">
          <button className="bot-2">ingresar</button>
        </a>
      </div>

      <div className="contenedor-2">
        <h4>Ley 3 (Comportamiento de la Entropía)</h4>
        <img src={icono3} width="16%" height="auto" />
        <p>Establece que, a medida que la temperatura se acerca al cero absoluto (0K), la entropía tiende a un valor mínimo constante.</p>
        <a href="../pages/ley_tres.html">
          <button className="bot-2">ingresar</button>
        </a>
      </div>

      <nav className="nav" aria-label="Navegación">
        <button className="bot-1" id="prev" aria-label="Anterior">&#8249;</button>
        <div className="dots" id="dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot active"></div>
          <div className="dot"></div>
        </div>
        <button className="bot-1" id="next" aria-label="Siguiente">&#8250;</button>
      </nav>

      <span className="contador" id="contador">1/4</span>
    </>
  );
}

export default App