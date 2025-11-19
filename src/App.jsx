import"./app.css"
import Nieto from "./assets/components/nieto"

import Padre from "./assets/components/padre"
import AppCOntext from "./assets/contest/Appontest"




const app  = ( )=>{
   const nombre = "Huguito"
   const padr= "hugo"
   

  return(
    <div className="apps">

      <AppCOntext.Provider value={nombre} >
      <Nieto nombre ={nombre}/>
      </AppCOntext.Provider>

      <AppCOntext.Provider value={padr} >
      <Padre nombre ={padr}/>
      </AppCOntext.Provider>
      
 */}
    </div>
  )
}

export default app