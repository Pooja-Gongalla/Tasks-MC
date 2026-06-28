import React, { useState } from "react";

const Testpage = () => {
  const data = [
    "Apple", "Banana", "Orange", "Grapes", "Mango",
    "Kiwi", "Pineapple", "Strawberry", "Blueberry", "Watermelon",
    "Papaya", "Cherry", "Peach", "Guava", "Lemon"
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const startPage = (currentPage - 1) * itemsPerPage;
  const endPage = startPage + itemsPerPage;
  const currentItems = data.slice(startPage, endPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const gotoPage = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  /*This ensures the page number is valid (between 1 and totalPages).

If valid, it updates the state using setCurrentPage(pageNum).
*/

  return (
    <div>
      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div>
        <button onClick={() => gotoPage(currentPage - 1)} disabled={currentPage === 1}>
          Previous
        </button>
 
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index + 1}
            onClick={() => gotoPage(index + 1)}
            style={{
              fontWeight: currentPage === index + 1 ? "bold" : "normal"
            }}
          >
            {index + 1}
          </button>
        ))} 
 
        <button onClick={() => gotoPage(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Testpage;

/*
This ensures the page number is valid (between 1 and totalPages).

If valid, it updates the state using setCurrentPage(pageNum).
*/
/*
Array.from({ length: totalPages })
Creates a new array with totalPages number of empty elements.

Example: if totalPages = 5, this creates: [undefined, undefined, undefined, undefined, undefined]

2. .map((_, index) => (...))
Iterates over each item in the array (we don’t care about the value, so _ is used as the placeholder).

index is the index of the current iteration: 0, 1, 2, ...

3. key={index + 1}
React needs a unique key for each element in a list.

Here, the key is index + 1 to match the page numbers (starts from 1 instead of 0).

4. onClick={() => gotoPage(index + 1)}
When the button is clicked, it triggers the gotoPage function with the page number index + 1.

This updates the current page state.

5. style={{ ... }}
Conditional styling to visually indicate which page is active:

Bold font and blue background if the current page matches index + 1

Normal font and white background otherwise

6. Button content: {index + 1}
The number displayed inside the button (page number)

*/