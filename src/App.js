// Importa los estilos CSS
import "./App.css";

// Importa useState desde React
import { useState } from "react";

// Componente principal
function App() {

  // Estado para guardar el peso
  const [peso, setPeso] = useState("");

  // Estado para guardar la estatura
  const [estatura, setEstatura] = useState("");

  // Estado para guardar el IMC
  const [imc, setImc] = useState("");

  // Estado para guardar el mensaje
  const [mensaje, setMensaje] = useState("");

  // Función para calcular el IMC
  const calcularIMC = () => {

    // Reemplaza comas por puntos
    const pesoTexto = peso.toString().replace(",", ".");
    const estaturaTexto = estatura.toString().replace(",", ".");

    // Convierte los datos a números
    const pesoNumero = parseFloat(pesoTexto);
    let estaturaNumero = parseFloat(estaturaTexto);

    // Validación básica
    if (isNaN(pesoNumero) || isNaN(estaturaNumero)) {
      setMensaje("Por favor ingresa valores válidos");
      setImc("");
      return;
    }

    // Si la estatura es menor a 3,
    // el sistema entiende que está en metros
    if (estaturaNumero < 3) {
      estaturaNumero = estaturaNumero * 100;
    }

    // Convierte centímetros a metros
    const alturaMetros = estaturaNumero / 100;

    // Fórmula del IMC
    const resultado = pesoNumero / (alturaMetros * alturaMetros);

    // Redondea el resultado a 2 decimales
    const imcFinal = resultado.toFixed(2);

    // Guarda el IMC
    setImc(imcFinal);

    // Clasificación del IMC
    if (resultado < 18.5) {
      setMensaje("Peso inferior al normal");
    } 
    else if (resultado >= 18.5 && resultado < 25) {
      setMensaje("Peso normal");
    } 
    else if (resultado >= 25 && resultado < 30) {
      setMensaje("Peso superior al normal");
    } 
    else {
      setMensaje("Obesidad");
    }
  };

  // Diseño de la aplicación
  return (
    <div className="contenedor">

      {/* Tarjeta principal */}
      <div className="card">

        {/* Título */}
        <h1>Calculadora IMC</h1>

        {/* Subtítulo */}
        <p className="subtitulo">
          Índice de Masa Corporal
        </p>

        {/* Campo para ingresar el peso */}
        <input
          type="text"
          placeholder="Peso en kilogramos"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />

        {/* Campo para ingresar la estatura */}
        <input
          type="text"
          placeholder="Estatura en centímetros"
          value={estatura}
          onChange={(e) => setEstatura(e.target.value)}
        />

        {/* Botón para calcular */}
        <button onClick={calcularIMC}>
          Calcular IMC
        </button>

        {/* Mostrar resultado */}
        {imc && (
          <div className="resultado">

            <h2>Tu IMC es: {imc}</h2>

            <p>{mensaje}</p>

          </div>
        )}

        {/* Mostrar mensaje de error */}
        {!imc && mensaje === "Por favor ingresa valores válidos" && (
          <p className="error">{mensaje}</p>
        )}

      </div>

    </div>
  );
}

// Exporta el componente
export default App;