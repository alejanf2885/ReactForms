import { useRef, useState } from "react"
import "./TablaMultiplicar.css"

export default function TablaMultiplicar() {


    const [tabla, setTabla] = useState([])
    const numberRef = useRef(null)
    

    const crearTablaMultiplicar = (e) => {
        console.log('entro')
        e.preventDefault();
        let aux = []
        let numero = numberRef.current.value

        for (let i = 1; i <= 10; i++) {
            
            aux.push(i*numero)
            
        }

        setTabla(aux)

    }
    
    return(
        <div>
            <h1>Tabla de multiplicar</h1>
            <label htmlFor="">Introduce la tabla de multiplicar</label>
            <input type="number" ref={numberRef} />
            <button onClick={crearTablaMultiplicar}>
                Ver tabla
            </button>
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
                        {tabla.map((number,i)=>(
                            <tr key={i}>
                                <td>{`${numberRef.current.value} x ${i+1} `}</td>
                                <td>{`${number}`}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )

};
