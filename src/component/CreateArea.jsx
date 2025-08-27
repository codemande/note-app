function CreateArea() {
  return (
    <form className="create-note">
      <input 
        type="text"
        placeholder="Title" 
      />
      <textarea 
        name=""
        placeholder="Take a note..."
        rows="3"
      />
      <button>Add</button>
    </form>
  )
}

export default CreateArea;