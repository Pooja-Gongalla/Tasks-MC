import React, { useState } from "react";
import Data from "../Utils/Data";
import {FaChevronDown,FaChevronUp} from "react-icons/fa";

function Acronium() {
    const [openIndex, setOpenIndex] = useState(null);
    function handleClick(index) {
        setOpenIndex(openIndex == index ? null : index);
    }

    return !Data || (Data.length=== 0) ? "No items available" :
     (
        <div>
            <h1>Acronium</h1>
            {
                Data.map((item, index) => {
                    return (
                        <div key={index}>

                            <div>
                                <button onClick={() => handleClick(index)}>{item.name}
                                  {openIndex==index ? <FaChevronUp /> : <FaChevronDown/>}

                                </button>
                            </div>
                            <div>
                                {
                                    openIndex === index && 
                                    item.description
                                }
                            </div>


                        </div>

                    );
                })
            }
        </div>
    )
    

}

export default Acronium;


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

/*You used return inside an arrow function with parentheses (), which does not need return

Or if you want to use return, you must use curly braces {} instead of () and ensure proper return
*/


/*
Two Ways to Write Arrow Functions:
✅ 1. Implicit Return — No return keyword needed
You can skip the return keyword if you use parentheses () right after the arrow:

js
Copy
Edit
const greet = () => "Hello";  // Implicit return of "Hello"

const jsxExample = () => (
  <div>Hello</div>  // React JSX gets returned implicitly
);
✅ 2. Explicit Return — You must use return when using curly braces {}
js
Copy
Edit
const greet = () => {
  return "Hello";  // Explicit return
};

const jsxExample = () => {
  return (
    <div>Hello</div>  // Must use `return` with {}
  );
};


 So, when to use explicit return?
Use explicit return when:

You’re using {} in your arrow function body

You need to run multiple lines/statements inside the arrow function before returning

You want to make the return logic clearer in complex JSX

*/