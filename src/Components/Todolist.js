import React, { use, useState } from "react";
const Todolist = () => {
    const [task, setTask] = useState();
    const [actiontask, setactiontask] = useState([]);
    const addTask = () => {
         if(task.trim()=="") return;
        setactiontask([...actiontask, task]);
     }
     const RemoveTask=(indextask)=>
     {
       // setactiontask(actiontask.filter((_,index)=>index!==indextask));
        setactiontask(actiontask.filter((_,index)=>index!==indextask))
     }
    return (
        <div>
           <input type="text" placeholder="Enter task" value={task} onChange={(e)=>setTask(e.target.value)}/>
            <button onClick={addTask}>add</button>
         
                <ul>
                    {actiontask.map((t,index)=>(
                    <li key={index}>
                        {t}
                       <button onClick={()=>RemoveTask(index)}>Remove</button>
                    </li>
                    
                ))}
                 </ul>
              
        </div>
    );


};
export default Todolist;

