import { useState } from "react";
import { useTodo } from "../context/TodoContext";
import { useThemeContext } from "../context/ThemeContext";
import "../App.css"

export default function TodoItem({ createdAt, id, title, done }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(title);
  const { removeItem, editItem, toggleCompleted } = useTodo();
  const {darkTheme} = useThemeContext();
  const date = new Date(createdAt).toLocaleString();

  const handleEdit = () => {
    if (isEditing) {
      //edit function
      editItem(id, text);
      setIsEditing(!isEditing);
    } else {
      setIsEditing(!isEditing);
    }
  };

  return (
    <div
      style={{ border: "solid white" }}
      className={`${darkTheme ? "dark-theme" : "light-theme"}`}  
    >
      <p>{date}</p>
      <p>{id}</p>

      {isEditing ? (
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <h3>{title}</h3>
      )}

      <input
        type="checkbox"
        id="checkbox"
        checked={done}
        onChange={() => toggleCompleted(id)}
      />

      <label htmlFor="checkbox">completed</label>
      <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
      <button onClick={() => removeItem(id)}>Delete</button>
    </div>
  );
}
