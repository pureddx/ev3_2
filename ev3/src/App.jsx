import { useState } from 'react'


export const App = () => {


  /* Variables a utilizar */
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [edad, setEdad] = useState("");
  const [actividad, setActividad] = useState("");
  const [calorias, setCalorias] = useState("");
  const [resultado, setResultado] = useState(null);
  const [estado, setEstado] = useState("");


  const calcular = (e) => {
    e.preventDefault();

    if (!peso || !altura || !edad || !actividad) {
      alert("Por favor, complete los campos")
      return;
    }

    const calorias = (10 * peso) + (6.25 * altura) - (5 * edad) + (500 * actividad)

    let clasificacion;
      if (calorias < 2000) clasificacion = "Deficit / Bajo";
      else if (calorias >= 2000 && calorias <= 2500) clasificacion = "Mantenimiento Estandar";
      else clasificacion = "Superavit / Muy Alto";


      setResultado(calorias.toFixed(2))
      setEstado(clasificacion)

     }

  const limpiar = () => {
    setPeso("");
    setAltura("");
    setEdad("");
    setActividad("");
    setCalorias("");
    setResultado(null);
    setEstado("");
  }

  const obtenerColor = () => {
     if (estado === "Deficit / Bajo") return "secondary";
     else if (estado === "Mantenimiento Estandar") return "warning";
     else if (estado === "Superavit / Muy Alto") return "danger";
  }


  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-dark text-white">
              <h3 className="mb-0">Calculadora de Calorias Diarias</h3>
            </div>

            <div className='card-body'>
              <form onSubmit={calcular}>
                <div className="mb-3">
                  <label className="form-label">Peso actual (kg):</label>
                  <input className="form-control" type="number" value={peso} onChange={(e) => setPeso(e.target.value)}/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Altura (cm):</label>
                  <input className="form-control" type="number" step="0.01" value={altura} onChange={(e) => setAltura(e.target.value)}/>
                </div>

                <div className="mb-3">
                  <label className="form-label">Edad (años):</label>
                  <input className="form-control" type="number" step="1" value={edad} onChange={(e) => setEdad(e.target.value)}/>
                </div>

                  <div className="mb-3">
                  <label className="form-label">Factor de actividad (ej. 1.2 a 1.9):</label>
                  <input className="form-control" type="number" step="0.1" value={actividad} onChange={(e) => setActividad(e.target.value)}/>
                </div>


                {/* Botones */}
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-dark">
                    Calcular
                  </button>

                  <button type="button" className="btn btn-danger" onClick={limpiar}>
                    Limpiar
                  </button>
                  
                </div>

              </form>
            </div>
            

            {resultado && (
              <div className={`alert alert-${obtenerColor()} m-3`}>
                  <h5><strong>Resultados:</strong></h5>
                  <p>
                    <strong>Peso:</strong> {peso}
                  </p>

                  <p>
                    <strong>Altura:</strong> {altura} cm
                  </p>
                   
                   <p>
                    <strong>Calorias:</strong> {calorias}
                   </p>

                  <p>
                    <strong>Estado:</strong> {estado}
                  </p>
              </div>
            )}


          </div>
        </div>
      </div>
    </div>
  )


}