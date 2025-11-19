import {useContext} from "react"
import AppCOntext from "../contest/Appontest"


const Nieto = () =>{

    const nombre = useContext(AppCOntext)
    return(
        <div>
            <h1>Nieto {nombre} </h1>
        </div>
    )
}


export default Nieto