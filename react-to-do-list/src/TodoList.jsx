import { useState, useEffect} from "react" //import useEffect bcoz we need to save to localStorage whenever tasks change
function TodoList(){
    const [tasks, setTasks] = useState(() => { //instead of starting with empty array,we checklocalStorage first.if tasks were saved b4 load them if not start empty
        const saved = localStorage.getItem("tasks")
        return saved ? JSON.parse(saved):[]
    })
    const [input,setInput]  = useState("") //store what user is currently typed in the inputbox .starts as empty string
    const [checkedtasks,setCheckedtasks] = useState([]) //stores indexes of checked tasks.//starts as empty array.when u tick a checkbox ,that task index gets added here
    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(tasks))
    },[tasks]) //[tasks] means run this  whenever task changes//everytime u add or delete a task it saves to localStorage automatically
    function add(){
       setTasks([...tasks,input]) //copy all existing tasks and add a new one
       setInput("") //clear the input box after adding
    }
    function deleteTask(index){ //keep all the tasks whose index is not equal to the clicked one
       setTasks(tasks.filter((task, i) => i !== index )) //we used in dom,the task value itself to filter like removing a specific text//in react ,with an index ew filter by position number bcoz multiple tasks have same text so need 2 parameters - the current item value,the current item index
    }
    function toggleCheck(index){ //if index is already in the checkedTasks remove it if not add it
        setCheckedtasks(checkedtasks.includes(index)?checkedtasks.filter(i => i !== index):[...checkedtasks,index])
    }
    return(
    <div className="container">
        <h1 className="heading">To-Do List</h1>
        <input type="text" className="input" placeholder="Add a new task" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => {
                                                                                                                                                      if((e.key) === "Enter"){
                                                                                                                                                        add()}}}></input>
        <button className="btn" onClick={add}>Add</button>
        <div>
            {tasks.map((task,index)=>(<div key={index} className="box">
                                     
                                     <input type="checkbox" onChange={() => toggleCheck(index)}/>
                                     <span style={{textDecoration:checkedtasks.includes(index) ? "line-through" : "none"}}>{task}</span>
                                    
                                     <button onClick={() => deleteTask(index)} className="delBtn">delete</button>

         </div>
            ))}
        
         </div>
         </div>
    ) 
}                           
export default TodoList