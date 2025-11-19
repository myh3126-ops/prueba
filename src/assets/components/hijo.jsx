import {useContext} from "react"
import AppCOntext from "../contest/Appontest"

const Hijo = () =>{
    const padre = useContext(AppCOntext)

    return(
        <div>
            <h1>Hijo {padre}</h1>
            <Nieto />
        </div>
    )
}
export default Hijo