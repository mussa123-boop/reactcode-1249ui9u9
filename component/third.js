
import Globalcontext from "./global";
import { useContext } from "react";

export default function Third(){
    
    const {count,setcount}= useContext(Globalcontext);


    return(
      <>
        <h3>hello {count}</h3>

        <button onClick={(()=>setcount(count+1))}>increment</button>
        </>
    )
}