import React from "react";
import { useState } from "react";
const Toggle=()=>
{
    const [black,setBlack]=useState(false);
    const handleToggle=()=>
    {
        setBlack(!black);

    }
    return(
        <div>
            <button onClick={handleToggle} style={{color:"red" ? "black": "red"}}>Toggle</button>

        </div>
    )

}
export default Toggle; 