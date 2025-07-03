import React, { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
const OtpValidate = () => {
    const OTP_DIGITS_COUNT = 5; //if i change to 3 or 4 or 6 it should work
    const [inputArr, setinputArr] = useState(new Array(OTP_DIGITS_COUNT).fill("")); //here by using the array im creating the empty array 
    const refArr=useRef([]); //refArr varible store the reference of the input box
    //as soon as load the page it should point out to the first index
    useEffect(()=>{
         refArr.current[0]?.focus();   
    },[]);
    /* read about the ?.(optional chaining)*/

    const handleOnChange=(value,index)=>
    {
        if(isNaN(value)) //By using this it will only allow numbers not letters
            return;
        console.log(value);
        const newValue=value.trim();
        const newArr=[...inputArr];
        newArr[index]=newValue.slice(-1);
        /*above line ensures that only the last digit typed into the OTP input is stored, so even if the user pastes multiple characters, only one digit is saved.
        */
        setinputArr(newArr);
       newValue && refArr.current[index+1] ?. focus(); //by using this if we are in 2nd index the cursor point out to 3rd and so on...

    }
    // const handleOnKeyDown=(e,index)=> //by using the below code deleting the previous element and taking the cursor to next num
    // {
    //         console.log(e); //by using this in console the code print as backspace here
    //         if(e.key==="Backspace")
    //         {
    //             refArr.current[index-1]?.focus();  // by using this first focusing on prev num then backspace is happening 
    //         }
    // }
       const handleOnKeyDown=(e,index)=> //by using the below code deleting the previous element and taking the cursor to next num
    {
            console.log(e); //by using this in console the code print as backspace here
            if(!e.target.value && e.key==="Backspace")
            {
                refArr.current[index-1]?.focus();
            }
    }


    return (
        <div>
            <h1>Validate OTP</h1>
            {inputArr.map((input,index) => (
               <input className="otp-inp" key={index} type="text" value={inputArr[index]} 
                ref={(input)=>(refArr.current[index]=input)}
               onChange={(e)=>handleOnChange(e.target.value,index)}
               onKeyDown={e=>handleOnKeyDown(e,index)}
               />
            ) )}
        </div>
    );
};
export default OtpValidate;