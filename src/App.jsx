import "./App.css";
import ThemeElement from "./components/ThemeElement";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useThemeContext } from "./context/ThemeContext";

function App() {
  const {darkTheme} = useThemeContext()

  return (
    <>
      <main className={`main ${darkTheme ? "dark-theme" : "light-theme"}`}>
        <TodoForm />
        <TodoList />
        <ThemeElement />
      </main>
    </>
  );
}

export default App;
