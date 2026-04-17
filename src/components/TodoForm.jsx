import { useState } from "react";
import { useTodo } from "../context/TodoContext";
import { useThemeContext } from "../context/ThemeContext";
import "../App.css"

export default function TodoForm() {
  const {darkTheme} = useThemeContext();
  const { addItem } = useTodo();
  const [text, setText] = useState("");

  //handler function that uses additem to create a todo object based on text state.
  const handleSubmit = (e) => {
    e.preventDefault();
    addItem(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={`${darkTheme ? "dark-theme" : "light-theme"}`}
      />
      <button>Add</button>
      <button>Delete todo</button>
    </form>
  );
}
