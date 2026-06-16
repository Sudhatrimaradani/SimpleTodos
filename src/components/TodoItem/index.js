import './index.css'

const TodoItem = props => {
  const {delteUserDetails, deleteUser} = props
  const {id, title} = delteUserDetails
  console.log(`title:${title}`)
  const onDelete = () => {
    deleteUser(id)
  }
  return (
    <li className="list-item-container">
      <p className="para">{title}</p>
      <button className="button" type="button" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}
export default TodoItem
