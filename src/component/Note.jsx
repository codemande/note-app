import DeleteIcon from '@mui/icons-material/Delete';
import "./Note.css"

function Note(props) {

  //handle delete button
  function handleClick() {
    props.onDelete(props.id)
  }

  return(
    <div className="note">
      <h2>{props.title}</h2>
      <p>{props.content}</p>
      <button
        onClick={handleClick}
      >
        <DeleteIcon/>
      </button>
    </div>
  )
}

export default Note;