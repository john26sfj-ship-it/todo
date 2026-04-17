import { TODO_FILTERS_OPTIONS } from "../utils/constants";
import { useThemeContext } from "../context/ThemeContext";
import "../App.css"

export default function TodoFilter({ filter, setFilter }) {
  const {darkTheme} = useThemeContext()

  return (
    <select
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    className={`${darkTheme ? "dark-theme" : "light-theme"}`}
    >
      {TODO_FILTERS_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
