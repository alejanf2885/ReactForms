import { useEffect, useState } from "react";
import "./TablaMultiplicar.css";
const tablaRam = Array.from(
  { length: 6 },
  () => Math.floor(Math.random() * 10) + 1
);

export default function TablaMultiplicar() {
  const [tabla, setTabla] = useState([]);
  const [numberSelect, setNumber] = useState(tablaRam[0]);

  useEffect(() => {
    crearTablaMultiplicar(numberSelect);
  }, [numberSelect]);

  const crearTablaMultiplicar = (num) => {
    let aux = [];
    console.log(num);
    console.log(numberSelect + " numero seleccionado");
    const numberFinal = parseInt(num || numberSelect);

    for (let i = 1; i <= 10; i++) {
      aux.push(i * numberFinal);
    }

    setTabla(aux);
  };

  return (
    <div>
      <h1>Tabla de multiplicar</h1>
      <label htmlFor="">Introduce la tabla de multiplicar</label>
      <select
        value={numberSelect ?? ""}
        onChange={(e) => {
          setNumber(e.target.value);
        }}
      >
        {tablaRam.map((number, i) => (
          <option key={i} value={number}>
            {number}
          </option>
        ))}
      </select>
      <br />
      <div>
        <table>
          <thead>
            <tr>
              <th>Operación</th>
              <th>Resultado</th>
            </tr>
          </thead>
          <tbody>
            {tabla.map((number, i) => (
              <tr key={i}>
                <td>{`${numberSelect} x ${i + 1} `}</td>
                <td>{`${number}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
