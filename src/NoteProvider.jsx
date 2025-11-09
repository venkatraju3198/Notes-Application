import { createContext, useState , useEffect} from "react" 
import {v4 as uuidv4} from 'uuid'

export let ContextApi = createContext()

const NoteProvider = (props) => { 

     
    let [state , setState] = useState({
        title : "",
        description : "",
        category : ""
    })  

     //to get data(task) from localStorage

     let getLocalItems = ()=>{
       let lists = localStorage.getItem("lists")
       if(lists){
         return JSON.parse(lists)
       } else {
          return []
       }
     }



    let [task , setTask] = useState(getLocalItems()) //to store multiple values together

    let addTask = (title , description , category) => {
        setTask([...task,{title , description,  category , id : uuidv4()}]) 
    }  

    //to add task in localStorage
      useEffect(()=>{
         localStorage.setItem("lists", JSON.stringify(task))
      },[task])

      let [selectedCategory , setSelectedCategory] = useState("all") 

      let handleCategory = (e)=>{
        setSelectedCategory(e.target.value)    
      }

      // task = [{n1}, {n2}, {n3}]
      let handleDelete = (x)=>{ //x=> id of the data to be deleted, 3
        let filteredItem = task.filter((value)=> value.id !== x) //1!=3, 2!=3, 3!=3
        console.log(filteredItem);  //[{n1},{n2}]
        setTask(filteredItem)
      }

      let handleUpdate = (y)=> {  //y=> id of data to be updated , 2
        let restItems = task.filter((value)=>value.id !== y)  //1!=2, 2!=2, 3!=2
        console.log(restItems); //![{n1}, {n3}] => remaining data which should not be updated

        let updateItem = task.find((value)=>value.id === y)  //1==2, 2==2
        console.log(updateItem);  //!{n} => Data to be updated

        setState({
          title: updateItem.title,
          description : updateItem.description,
          category : updateItem.category,
          id : updateItem.id
        })  // To display the note to be updated in the form so that user can update

        setTask(restItems)  //To display remaining notes(not to be updated) as it is on UI
      }

  return (
    <ContextApi.Provider value={{state , setState , addTask , selectedCategory , handleCategory, task, handleDelete, handleUpdate}}>
       {props.children}
    </ContextApi.Provider>
  )
}

export default NoteProvider