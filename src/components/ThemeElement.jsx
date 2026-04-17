import { useThemeContext } from "../context/ThemeContext"
import "../App.css";

export default function ThemeElement() {
    const {darkTheme, handleDarkTheme} = useThemeContext();
    const themeText = darkTheme === false ? "Lyst." : "Mørkt.";

    return (
        <>
            <button onClick={handleDarkTheme}
                className={`${darkTheme ? "dark-theme" : "light-theme"}`}>Bytt tema</button>
            <h3>Gjeldende tema: {themeText}</h3>
        </>
    )
}