import React from 'react';
import { useState, useEffect } from 'react';
const FullDate = () => {

    const [currentDateTime, setcurrentDateTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => {
          
         setcurrentDateTime(new Date());
        }, 1000)

        return () => clearInterval(timer);

    }, []);

    const formattedDate = currentDateTime.toLocalTimeString();
    const formattedTime = currentDateTime.toLocalDateString();

    return (
        <div>
            <h1>{formattedDate}</h1>
            <h1>{formattedTime}</h1>
        </div>
    )

}
export default FullDate;