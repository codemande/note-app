import { useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';
import "./CreateArea.css"

function CreateArea(props) {

  // save state of textArea expansion 
  const [isExpanded, setIsExpanded] = useState(false);

  //creating state for input and textArea values
  const [note, setNote] = useState({
    title:'',
    content:''
  })

  //Move the value of input and textArea into state
  function handleChange(event) {
    const { name, value } = event.target;

    setNote(preValue => {
      return {
        ...preValue,
        [name] : value
      };
    });
  }

  //Button functionality to send values to note
  function submitNote(event){
    props.addNote(note);
    setNote({
      title:'',
      content:''
    });
    event.preventDefault();
  }

  function expand() {
    setIsExpanded(true);
  }

  return (
    <div className="create-note-container">
      <form className="create-note">
        {isExpanded && (
          <input 
            type="text"
            placeholder="Title" 
            name="title"
            onChange={handleChange}
            value={note.title}
          />
        )}
        <textarea 
          name="content"
          placeholder="Take a note..."
          rows={isExpanded ? "3" : "1"}
          onChange={handleChange}
          value={note.content}
          onClick={expand}
        />
        <Zoom in={isExpanded}>
          <Fab
            onClick={submitNote}
          >
            <AddIcon/>
          </Fab>
        </Zoom>
      </form>
    </div>
  )
}

export default CreateArea;