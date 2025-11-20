import"./app.css"
import Nieto from "./assets/components/nieto"

import Padre from "./assets/components/padre"
import AppContext from "./assets/contest/Appontest"




const App  = ( )=>{
   const nombre = "Huguito"
   const padr= "hugo"
   

  return(
    <div className="apps">

      <AppContext.Provider value={nombre} >
      <Nieto nombre ={nombre}/>
      </AppContext.Provider>

     
      
 
        </div>
  );
};

export default App