import { useRef, useState } from "react";

export default function SeleccionMultiple() {
  // Usamos useRef para referenciar el select
  const selectRef = useRef(null);
  const [seleccionado, setSelect] = useState('')

  const mostrarSeleccionados = (e) => {
    e.preventDefault(); 
    let data = ''

    const options = selectRef.current.options;
    const seleccionados = [];

    // Iteramos las opciones para saber cuáles están seleccionadas
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        seleccionados.push(options[i].value);
      }
    }

    setSelect("Seleccionados: " + seleccionados.join(", "));
  };

  return (
    <div>
      <h1>Seleccion Multiple</h1>
      <form onSubmit={mostrarSeleccionados}>
        <label htmlFor="miSelect">Seleccionar varios elementos</label>
        <br />
        <select id="miSelect" multiple size={7} ref={selectRef}>
          <option value="Elemento 1">Elemento 1</option>
          <option value="Elemento 2">Elemento 2</option>
          <option value="Elemento 3">Elemento 3</option>
          <option value="Elemento 4">Elemento 4</option>
          <option value="Elemento 5">Elemento 5</option>
          <option value="Elemento 6">Elemento 6</option>
          <option value="Elemento 7">Elemento 7</option>
          
        </select>
        <br />
        <button type="submit">Mostrar seleccionados</button>
        
        <p>{seleccionado}</p>
      </form>
    </div>
  );
}
