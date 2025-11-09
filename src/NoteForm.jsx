import { useContext } from "react";
import { ContextApi } from "./NoteProvider";
const NoteForm = () => {
  let data = useContext(ContextApi);
  console.log(data); //{state: {…}, setState: ƒ, addTask: ƒ}
  let { state, setState, addTask } = data;
  let { title, description, category } = state;

  let handleChange = (e) => {
    let { name, value } = e.target;
    setState({ ...state, [name]: value });
  };
  
  let handleSubmit = (e)=>{
    e.preventDefault()
    addTask(title , description , category)  
    setState({title : "", description : "", category: ""})
  }

  return (
    <main className="formBlock">
      <form onSubmit={handleSubmit}>
        <div className="form-content">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={title}
            onChange={handleChange}
          />
        </div>

        <div className="form-content">
          <label>Description</label>
          <textarea
            cols={50}
            rows={10}
            name="description"
            value={description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-content">
          <label>Category</label>
          <select name="category" value={category} onChange={handleChange}>
            <option value="">Select</option>
            <option value="personal">Personal</option>
            <option value="financial">Financial</option>
            <option value="work">Work</option>
          </select>
        </div>

        <div className="form-content">
          <button>Submit</button>
        </div>
      </form>
    </main>
  );
};

export default NoteForm;
