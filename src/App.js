import style from './App.module.css';
import { useState, useEffect } from 'react';
function App() {
  const [addtask,setAddTask] = useState("");
  const [tasks,setTasks] = useState([]);
  const [completedTasks,setCompletedTasks] = useState([]);
  const [activeTab, setActiveTab] = useState("All"); 
  const addTaskHandle= () => {
    if(!addtask.trim()) return;
    setTasks([...tasks, addtask]);
    setAddTask("");
  }
  const toggleComplete = (task) => {
  if (completedTasks.includes(task)) {
    // agar pehle se completed me hai to remove karo
    setCompletedTasks(completedTasks.filter((t) => t !== task));
  } else {
    // warna add kar do
    setCompletedTasks([...completedTasks, task]);
  }
  };
  const AllTasksHandler = () => setActiveTab("All");
  const CompletedTasksHandler = () => setActiveTab("Completed");
  const PendingTasksHandler = () => setActiveTab("Pending");
  const filteredTasks = tasks.filter((task) => {
  if (activeTab === "Completed") return completedTasks.includes(task);
  if (activeTab === "Pending") return !completedTasks.includes(task);
  return true; // All
});
  const deleteTaskHandle = (task) => {
  setTasks(tasks.filter((t) => t !== task));
  setCompletedTasks(completedTasks.filter((t) => t !== task));
};
useEffect(() => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const savedCompleted = JSON.parse(localStorage.getItem("completedTasks")) || [];
  console.log("Loaded from localStorage:", savedTasks, savedCompleted);
  setTasks(savedTasks);
  setCompletedTasks(savedCompleted);
}, []);
useEffect(() => {
  console.log("Saving to localStorage...", tasks, completedTasks);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
}, [tasks, completedTasks]);
  return (
    <div className={style.app}>
      <div className={style.container}>
        <h1 className={style.h1}>ToDoLists App</h1>
        <div className={style.row + ' ' + style.history}>
          <div className={style.box}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-check-circle w-5 h-5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <div className={style.boxcontent}>
              <h3>Completed</h3>
              <h3 className={style.number}>{completedTasks.length}</h3>
            </div>
          </div>
          <div className={style.box}>
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-list w-5 h-5"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            <div className={style.boxcontent}>
              <h3>Total Tasks</h3>
              <h3 className={style.number}>{tasks.length}</h3>
            </div>
          </div>
          <div className={style.box}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-clock w-5 h-5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            <div className={style.boxcontent}>
              <h3>Pending</h3>
              <h3 className={style.number}>{tasks.length-completedTasks.length}</h3>
            </div>
          </div>
        </div>
        <div className={style.addtask}>
          <input type="text" placeholder="What needs to be done?" className={style.inputtask} id="taskinput" value={addtask} onChange={(e)=>setAddTask(e.target.value)} />
          <input type="button" value="Add Task" className={style.addbtn} onClick={addTaskHandle} />
        </div>
        <div className={style.tasklists}>
          <div className={style.tabs}>
            <button className={style.tablinks + (activeTab === "All" ? " " + style.active : "")} onClick={AllTasksHandler}>All</button>
            <button className={style.tablinks + (activeTab === "Completed" ? " " + style.active : "")} onClick={CompletedTasksHandler}>Completed</button>
            <button className={style.tablinks + (activeTab === "Pending" ? " " + style.active : "")} onClick={PendingTasksHandler}>Pending</button>
          </div>
          <div className={style.alltasks} id="alltasks">
            {filteredTasks.map((task, index) => (
    <div key={index} className={style.task}>
      <label>
        <input
          type="checkbox"
          checked={completedTasks.includes(task)}
          onChange={() => toggleComplete(task)}
        />
        <p className={style.taskname}>{task}</p>
      </label>
      <button className={style.delbtn} onClick={() => deleteTaskHandle(task)}>🗑</button>
    </div>
  ))}
            {/* <p className={style.notask}>No Tasks Added Yet!</p> */}
          </div>  
        </div>
      </div>
    </div>
  );
}

export default App;
