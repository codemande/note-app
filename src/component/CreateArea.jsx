import { useState } from "react";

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
    const {name, value} = event.target;
    setNote(preValue => {
      return {
        ...preValue,
        [name] : value
      }
    })
  }

  //Button functionality to send values to note
  function handleClick(event){
    props.addNote(note);
    setNote({
      title:'',
      content:''
    });
    event.preventDefault();
  }
  function expand() {
    setIsExpanded(true)
  }

  return (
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
      <button
        onClick={handleClick}
      >Add</button>
    </form>
  )
}

export default CreateArea;