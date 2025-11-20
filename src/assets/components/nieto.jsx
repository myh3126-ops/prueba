import {useContext} from "react"
import AppContext from "../contest/Appontest"


const Nieto = () =>{

    const nombre = useContext(AppContext)
    return(
        <div>
            <h1>Nieto {nombre} </h1>
        </div>
    )
}


export default Nieto