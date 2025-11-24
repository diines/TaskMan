import { useEffect, useState } from 'react'
import Taskform from './Components/Taskform'
import TaskList from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'
import './Style.css'

export default function App() {
    const[tasks, setTasks] = useState([]);
    // localStorage.setItem("tasks", JSON.stringify([]));
    useEffect(()=> {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    });

    const addTask = (task) => {
        setTasks([...tasks,task]);
    }

    const updateTask = (updatedTask, index) => {
        const newtask = [...tasks];
        newtask[index] = updatedTask;
        setTasks(newtask);
    }

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i != index))
    }

    const clearTasks = () => {
        setTasks([]);
    }
    return (
        <div> 
            <header>
                <h1>TaskMan</h1>
                <p><i>Your friendly Task Manager</i></p>
            </header>
            <Taskform addTask = {addTask}/>
            <TaskList tasks = {tasks} 
            updateTask = {updateTask} 
            deleteTask = {deleteTask}/>
            <ProgressTracker tasks = {tasks}/>
            {tasks.length>0 && (<button className='clear-btn' 
            onClick={clearTasks}>Clear All Tasks</button>)}
           
        </div>
    )
}