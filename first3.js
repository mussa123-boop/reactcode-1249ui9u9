import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Globalcontext from "./component/global";
import Second from "./component/second";


function App(){
 
    let[count,setcount]= useState(0);

    return(
     <>
        <Globalcontext.Provider value={{count,setcount}}>
        <h2>hello {count}</h2>
        <Second/>
        </Globalcontext.Provider>
    </>

    );
}
 ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
