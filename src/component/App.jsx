import { useState } from 'react'
import Header from './Header'
import CreateArea from './CreateArea'
import Note from './Note'
import Footer from './Footer'


function App() {
  //declare state to save notes 
  const [notes, setNotes] = useState([]);

  //add note functionality
  function addNote(newNote) {
    setNotes(prevNotes => {
      return [...prevNotes, newNote]
    })
  }

  return (
    <div>
      <Header/>
      <CreateArea
        addNote={addNote}
      />
      <Note/>
      <Footer/>
    </div>
  )
}

export default App
