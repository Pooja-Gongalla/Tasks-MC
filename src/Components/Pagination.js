import React, { useState } from "react";

const Pagination = () => {
  // Sample data
  const data = [
    "Apple", "Banana", "Orange", "Grapes", "Mango",
    "Kiwi", "Pineapple", "Strawberry", "Blueberry", "Watermelon",
    "Papaya", "Cherry", "Peach", "Guava", "Lemon"
  ];

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  // Calculate current page items
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.slice(startIndex, endIndex);

  const goToPage = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  return (
    <div style={{ width: "400px", margin: "0 auto", fontFamily: "Arial" }}>
      <h3>Fruits List (Page {currentPage})</h3>
      <ul>
        {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* Pagination Controls */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
          Previous
        </button>

        {Array.from({ length: totalPages }).map((_, index) => (
          <button 
            key={index + 1}
            onClick={() => goToPage(index + 1)}
            style={{
              fontWeight: currentPage === index + 1 ? "bold" : "normal",
              background: currentPage === index + 1 ? "#d0f0ff" : "white"
            }}
          >
            {index + 1}
          </button>
        ))}

        <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
