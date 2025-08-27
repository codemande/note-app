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
    });
  }

  function deleteNote(id){
    setNotes(prevNotes => {
      return (
        prevNotes.filter((noteItem, index) => {
          return index !== id;
        })
      )
    })
  }

  return (
    <div>
      <Header/>
      <CreateArea
        addNote={addNote}
      />
      {notes.map((noteItem, index) => {
        return (
          <Note
            key={index}
            id={index}
            title={noteItem.title}
            content={noteItem.content}
            onDelete={deleteNote}
          />
        )
      })}
      <Footer/>
    </div>
  )
}

export default App;
