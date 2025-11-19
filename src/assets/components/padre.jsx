import { useContext } from "react"
import AppCOntext from "../contest/Appontest"


const  Padre = () => {
        const padr = useContext(AppCOntext)



    return(
        <div>
            <h1>padre {padr}</h1>
            

            <padre/>

            
            
        </div>
    )    
}


export default Padre