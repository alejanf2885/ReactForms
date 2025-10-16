import { useRef, useState } from "react"

export default function Collatz() {


    const numeroRef = useRef(null);
    const [numeros, setNumeros] = useState([])


    const generarCollazt = (e) => {

        e.preventDefault()

        let number = parseInt(numeroRef.current.value);
        let aux = []

        while(number != 1){
            if(number % 2 == 0){
                number= number/2;
            }else{
                number = number * 3 + 1
            }
            aux.push(number);
        }

        setNumeros(aux)
        
        numeroRef.current.value = ''
    }

    return(
        <div>
            <h1>Conjetura Collatz</h1>

            <label htmlFor="">Introduce el numero</label>
            <input type="number" ref={numeroRef} />
            <button onClick={generarCollazt}>
                Monstrar conjetura
            </button>

            <ul>
                {
                  numeros.map((numero,i) => (
                    <li key={i}>{numero}</li>
                  ))  
                }
            </ul>
        </div>
    )
    
};
