import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({children}) {
    const [darkTheme, setDarkTheme] = useState(false);

    const handleDarkTheme = () => {
        setDarkTheme(prev => !prev);
    }
    const providerObj = {
        darkTheme,
        handleDarkTheme,
  };

    return (
        <ThemeContext.Provider value={providerObj}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useThemeContext() {
    const context = useContext(ThemeContext);
    if(!context) {
        throw new Error("Must be inside a ThemeProvider!")
    }
    return context;
}