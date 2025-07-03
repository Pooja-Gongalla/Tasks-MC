import React from 'react';
const Sortsalary = () => {
  const ListData = [
    { name: "Pooja", salary: 2000 },
    { name: "Teja", salary: 3000 },
    { name: "kaja", salary: 4000 },
  ];
  //sort employees by accesing order 
  const sortSalarydetails = [...ListData].sort((a, b) => (a.salary - b.salary));
 return (
  <div>
    <h1>Table Data</h1>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Salary</th>
        </tr>
      </thead>
      <tbody>
        {sortSalarydetails.map((t, index) => (
          <tr key={index}>
            <td>{t.name}</td>
            <td>{t.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

}
export default Sortsalary;

/*
const sortedEmployees = [...employees].sort((a, b) => a.salary - b.salary);
You're doing two things:

[...employees] → creates a copy of the array.

.sort() → sorts the copy, leaving the original employees array untouched.
*/

// const sortedEmployees = [...employees].sort((a, b) => a.salary - b.salary);
// Here’s what happens step by step:

// 🔹 Step 1: [...employees]
// This creates a new array with the same objects as employees.

// Think of it like copying the list structure, but not changing the original.

// The original employees array stays untouched.

// 🔹 Step 2: .sort((a, b) => a.salary - b.salary)
// This sorts the newly copied array, not the original one.

// 📌 So your assumption is 100% correct:
// We are only taking the data from employees to sort — but employees itself will not change.

// 🧠 In Simple Words:

// const original = [3, 2, 1];
// const sorted = [...original].sort();  // [1, 2, 3]
// console.log(original);                // [3, 2, 1] ✅ original is untouched
// Why this matters in React:
// If you sort the original array (e.g., state variable), it may cause bugs or side effects because React relies on immutability for rendering and state updates.

// Let me know if you'd like a visual demo or explanation using useState and useEffect

