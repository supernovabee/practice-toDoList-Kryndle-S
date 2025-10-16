import React from 'react';

function ToDoList () {
    const tasks = ["Learn React", "Build a Project", "Read Documentation"];
    return (
        <>
        <div id="ToDoList">
            <ul>
                {tasks.map((task, index)=> (
                    <li key={index}> {task} </li>
                ) )} 
            </ul>
            </div>
        </>
    );
};

export default ToDoList;