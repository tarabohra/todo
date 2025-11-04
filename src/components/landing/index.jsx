import { useEffect, useState } from "react"
import "./styles.css"

export default function Landing(){
  let [task, setTask]=useState({id:0, content:"", strike:false, edit:false});
  const [todo, setTodo]=useState([]);
  const [editContent,setEditContent]=useState("");
  useEffect(()=>{
    const storedTodos=JSON.parse(localStorage.getItem("todos")) || [];
    setTodo(storedTodos);
  },[]);


  function addBtnHandler(){
    if (task.content.trim()=="") return;
    const newTask={id:Date.now(), content:task.content, strike:false, edit:false};
    const newTodo=[...todo, newTask];
    localStorage.setItem("todos", JSON.stringify(newTodo));
    setTodo(newTodo);
    setTask({id:0, content:"", strike:false, edit:false});
  }

  function deleteTaskHandler(id){
    const allTodos=todo.filter(item=> item.id !==id);
    localStorage.setItem("todos", JSON.stringify(allTodos));
    setTodo(allTodos);
    
  }

  function handleChecked(id){
      const updatedTodos = todo.map(item =>
      item.id === id ? { ...item, strike: !item.strike } : item
      );
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      setTodo(updatedTodos); 
  }


  function editTaskHandler(id){
    const updatedTodos=todo.map(item=> item.id==id ? {...item, edit:true} :item);
    setTodo(updatedTodos);
  }

  function saveEdit(id){
    const updatedTodo=todo.map(item=> item.id==id ? {...item, content:editContent, edit:false} : item);
    localStorage.setItem("todos", JSON.stringify(updatedTodo));
    setTodo(updatedTodo);
  }
  const taskDone=todo.filter(item=> item.strike).length;
  const totalTask=todo.length;
  const totalProg=totalTask>0 ? Math.round ((taskDone*100)/totalTask) : 0;
 

  return <div className="todoBody">
    
    <div className="header">
      <div className="headingBlc"> <h2>Your Todo-List</h2></div>
      <div className="progressBlc">🚀 Progress:</div>
      <div className="progressBar" style={{width: `${totalProg}%`}}>{totalProg}%</div>
      <div className="taskTracker">{taskDone}/{totalTask}</div>
    </div>
    
    <div className="entryCol">
      <div className="entryBox"> 
        <input type="text" value={task.content} placeholder="Write your task" onChange={(e)=>setTask({...task, content:(e.target.value)})} />
      </div>
      <button className="addIcon" onClick={addBtnHandler}>➕</button>
    </div>

    {todo.map((t)=> <div key={t.id} className="todoList">
      <label className="checkboxLabel">
        <input type="checkbox" checked={t.strike} onChange={()=>handleChecked(t.id)} className="checkBox" />
      </label>
      {t.edit && !t.strike ?
          <div className="editBox"><input type="text" onKeyDown={(e)=>{if(e.key==="Enter") saveEdit(t.id)}} onChange={(e)=>setEditContent(e.target.value)} /> </div>
        : <div className="content" style={{textDecoration: t.strike==true ? "line-through" : null}}>{t.content}</div>
      }
      <div className="editIcon" onClick={()=>editTaskHandler(t.id)} >✏️</div>
      <div className="deleteIcon" onClick={()=>deleteTaskHandler(t.id)}>❌</div>
    </div>
    )}


  </div>
}