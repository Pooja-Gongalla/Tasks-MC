import React from "react";
import {useState} from "react";
const Filternames = () => {
    const [searchname, setSearchname] = useState("");
    const data = [

        { name: "Pooja", salary: 50 },
        { name: "Ravi", salary: 100 },
        { name: "Sita", salary: 150 }
    ];
    // const handleFilter = () => {
    //     console.log("Filter");

    // }
    const filteredData = data.filter((item) =>
        item.name.toLowerCase().includes(searchname.toLowerCase())
    );
    return (
        <div>

            <input type="text" placeholder="Enter name to filter" value={searchname}
                onChange={(e) => setSearchname(e.target.value)} />

            {/* <button onClick={handleFilter}>Filter</button> */}
            <ul>
                {filteredData.map((item, index) => (

                    <li key={index}>
                        {item.name}
                 </li>
                ))}

            </ul>
        </div>
    )
}
export default Filternames;
