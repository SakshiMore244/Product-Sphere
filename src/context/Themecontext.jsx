import React, { createContext, useState } from "react";
import { useEffect } from "react";

export const ThemeDataContext = createContext()

export const Themecontext = ({ children }) => {

    const [theme, setTheme] = useState('light')

    useEffect(() => {
        document.body.classList.remove("light", "dark");
        document.body.classList.add(theme);
    }, [theme]);


    return (
        <ThemeDataContext.Provider value={[theme, setTheme]}>
            {children}
        </ThemeDataContext.Provider>
    )

}