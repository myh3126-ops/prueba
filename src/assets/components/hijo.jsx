import {useContext} from "react"
import AppContext from "../contest/Appontest"

const Hijo = () =>{
    const padre = useContext(AppContext)

    return(
        <div>
            <h1>Hijo {padre}</h1>
            <Nieto />
        </div>
    )
}
export default Hijo