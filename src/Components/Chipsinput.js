import React from "react";
import {useState} from "react";
function Chipsinput() {
  const [inputText, setInputText] = useState("");
  const [chips, setChips] = useState([]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputText.trim() !== "") {
      // logic to add chips
      setChips((prev) => [...prev, inputText]);
      setInputText("");
    }
  };

  const handleDeleteChip = (index) => {
    const copyChips = [...chips];
    copyChips.splice(index, 1);
    setChips(copyChips);
  };

  return (
    <div>
      <h2>Chips Input</h2>
      <input
        type="text"
        placeholder="Type a chip and press tag"
        style={{ padding: "8px", width: "200px" }}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e)}
      />
      <div>
        {chips.map((chip, index) => (
          <div
            key={index}
            style={{
              background: "gray",
              margin: "10px",
              padding: "5px",
              color: "white",
            }}
          >
            {chip}
            <button
             style={{ color: "red" }}
              onClick={() => handleDeleteChip(index)}
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chipsinput;


// import { useState } from "react";
// const ChipsInput = () => {
//     const [inputText, setinputText] = useState("");
//     const [chips, setChips] = useState([]);
//     const handleKeyDown = (e) => {
//         if (e.key === "Enter" && inputText.trim() !== "") {
//             setChips(prev => [...prev, inputText]);
//             setinputText("");
//         }

//     }
//     const handleDelete = (index) => {
//         const copyChips = [...chips];
//         copyChips.splice(index, 1);
//         setChips(copyChips);
//     }
//     return (
//         <div>
//             <div>
//                 <input type="text" placeholder="Please enter skills" onChange={(e) => setinputText(e.target.value)} value={inputText} onkeyDown={(e) => handleKeyDown(e)} />
//             </div>
//             <div>
//                 {chips.map((item, index) => (
//                     <div key={index}>
//                         {item}
//                         <button onClick={() => handleDelete(index)}>X</button>
//                     </div>

//                 ))}
//             </div>



//         </div>

//     )
// }
//export default ChipsInput;