import { useState } from "react";

function CreateArea() {
  const [note, setNote] = useState({
    title:'',
    content:''
  })

  function handleChange(event) {
    const {name, value} = event.target;
    setNote(preValue => {
      return {
        ...preValue,
        [name] : value
      }
    })
  }

  function handleClick(){
    
  }

  return (
    <form className="create-note">
      <input 
        type="text"
        placeholder="Title" 
        name="title"
        onChange={handleChange}
      />
      <textarea 
        name="content"
        placeholder="Take a note..."
        rows="3"
        onChange={handleChange}
      />
      <button
        onClick={handleClick}
      >Add</button>
    </form>
  )
}

export default CreateArea;