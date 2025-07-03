import React, { useEffect } from "react";
import { useState } from "react";
import "./Styles.css";
const ProgressBar = ({ progress }) => {
    const [animateProgress, setanimateProgress] = useState(0);
    useEffect(() => {
        setTimeout(() => setanimateProgress(progress), 100);
    }, [progress]);
    return (
        <div className="outer">
            <div className="inner" style={{
                // width: `${progress}%`
                //width:`${animatedProgress}% `, (instead of using below one if i use this line also the animation works but it is not a good practice) 
                transform: `translateX(${animateProgress - 100}%)`,

                color: progress < 5 ? "black" : "white",
            }}>
                {progress}%
            </div>
        </div>
    );
};

export default ProgressBar;

/*
  another intervier qn how to add accessability into the right progress bar.
  The intervier might ask how to add the animations 
*/