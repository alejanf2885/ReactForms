import { useRef } from "react";

export default function FormSimple() {
  const userRef = useRef(null);
  const passwRef = useRef(null);

  const manejarEvent = (e) => {
    e.preventDefault()

    const usuario = userRef.current.value;
    const contrasena = passwRef.current.value;

    console.log("Usuario:", usuario);
    console.log("Contraseña:", contrasena);
  };

  return (
    <div>
      <h1>Formulario Simple</h1>
      <form onSubmit={manejarEvent}>
        <label htmlFor="usuario">Usuario</label>
        <input
          type="text"
          id="usuario"
          placeholder="Usuario"
          ref={userRef}
        />

        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          placeholder="Contraseña"
          ref={passwRef}
        />

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
