// import React, { useState } from "react";
// import DataUsage from "Components/Acronium";

// const Acronium = ({ data }) => {
//     const [activeIndex, setactiveIndex] = useState(null);
//     function Handleacronium(index) {
//         if (activeIndex === index) {
//             setactiveIndex(null);
//         }
//         else {
//             setactiveIndex(index);
//         }
//     }
//     return (
//         <div>
//             {data.map((item, index) => (
//                 <div>
//                     <button onClick={() => Handleacronium(index)}>{item.title}</button>
//                     {activeIndex === index && (
//                         <div>
//                             {item.context}
//                         </div>


//                     )}



//                 </div>

//             ))}
//         </div>
//     )

// }
// export default Acronium;

/*if (activeIndex === index) {
    setactiveIndex(null);
}
This is checking:

If the button you clicked is already open (i.e., activeIndex === index), it means the section is currently visible.

So, it sets activeIndex to null — which closes the section.

🟩 In short: Clicking the same section again will toggle it closed. */

/*Code Part	What It Does
if (activeIndex === index)	Checks if clicked item is already active
setactiveIndex(null)	Collapses the section
{activeIndex === index && (...)}	Shows the section only if it's active
*/