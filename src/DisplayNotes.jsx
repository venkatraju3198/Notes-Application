import {useContext} from 'react'
import { ContextApi } from './NoteProvider'

const DisplayNotes = () => { 

  let data = useContext(ContextApi) 
  console.log(data); 
  let {selectedCategory, handleCategory , task, handleDelete, handleUpdate} = data   
  return (
<main className='displaySection'>
  <div className="selectDisplaySection" name='selectedCategory' value={selectedCategory} onChange={handleCategory}>
          <label>Select a category</label>                                 
          <input type="radio"  name="selectedCategory" value="all" defaultChecked/><span>All</span>
          <input type="radio"  name="selectedCategory" value="personal"/><span>Personal</span>
          <input type="radio"  name="selectedCategory" value="financial"/><span>Financial</span>
          <input type="radio"  name="selectedCategory" value="work"/><span>Work</span>
        </div>

        <section className="displayBlock">
            <div className="displayNotes">
              {
                task.length == 0 ? "No notes available" : task.map((value)=>{
                   return selectedCategory == "all" ? (
                     <div className="note" key={value.id}> 
                      <h2>Title : {value.title}</h2>
                      <p>Description : {value.description}</p>
                      <p>Category : {value.category}</p>
                      <button onClick={()=>handleUpdate(value.id)}>Update</button>
                      <button onClick={()=>handleDelete(value.id)}>Delete</button>
                     </div>
                   ) : (
                     selectedCategory == value.category && (
                        <div className="note" key={value.id}> 
                      <h2>Title : {value.title}</h2>
                      <p>Description : {value.description}</p>
                      <p>Category : {value.category}</p>
                      <button onClick={()=>handleUpdate(value.id)}>Update</button>
                      <button onClick={()=>handleDelete(value.id)}>Delete</button>
                     </div>
                     )
                   )
                })
              }
            </div>
        </section>

    </main>
  )
}

export default DisplayNotes