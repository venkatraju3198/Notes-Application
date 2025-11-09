import './global.css'
import Navbar from './Navbar'
import NoteForm from './NoteForm'
import DisplayNotes from './DisplayNotes'
import NoteProvider from './NoteProvider'

const App = () => {
  return (
    <>
    <Navbar/>
    <NoteProvider>
    <main className='container'>
    <NoteForm/>
    <DisplayNotes/>
    </main>
    </NoteProvider>
   
    </>
  )  
}

export default App