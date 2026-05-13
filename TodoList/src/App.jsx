import { useState } from "react"
import "./App.css"

const App = () => {

const[todoArr,settodoArr]=useState([
  "i have  clg at 10Am",
  "i have class react class at 6Pm",
  "i have task to do at 10Pm",
  "i want to sleep 12Am"

]);

const[task,setTask]=useState("");
const[updateIndex,setUpdateIndex]=useState(-1);

function deletetodo(index){
  let newArr = todoArr.filter((item,ind)=>{

   if(index==ind){
    return false;
   } 
    return true;

  });
  settodoArr(newArr);
}
function editTodo(index){
  setUpdateIndex(index);
  setTask(todoArr[index]);
}

let result=todoArr.map((item,ind)=>{
   return(
    < div className='todo' key={ind}>
      <h1>{item}</h1>
      <dev className='btns'>
      <button type="button" class="btn btn-info"onClick={()=>editTodo(ind)}>Edit</button>
      <button type="button" class="btn btn-danger" onClick={()=>deletetodo(ind)}>Delete</button>
      </dev>
    </div>
   )
});

function addTodo(){
  if(task.trim()==""){
    alert("Enter The Task");
    return;
  }
  let newArr =[...todoArr,task];
  settodoArr(newArr);
}

function getData(){
  setTask(event.target.value);
}
function Update(){
  if(task.trim()==""){
    alert("Fill The Task");
    return;
  }
    let newArr =[...todoArr];
    newArr[updateIndex]=task;
    settodoArr(newArr);
}

  return ( 
    <div>
      <div className='title'>
        <h1>TODO APP</h1>
      </div>
      <form className='inputfom'>
        <input type="text" className='input'onChange={getData} value={task}/>
        {
          updateIndex==-1?
        <button type="button" class="btn btn-primary" onClick={addTodo}>ADD</button>
        :
        <button type="button" class="btn btn-success"onClick={Update}>Update</button>


        }
      </form>
       <div>
        {result}
       </div>
    </div>
  )
}

export default App
