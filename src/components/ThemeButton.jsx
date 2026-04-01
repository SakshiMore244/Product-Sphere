import React from "react";
import { useContext } from "react";
import { ThemeDataContext } from "../context/Themecontext";
import { SunMoon } from "lucide-react";


const ThemeButton = () => {

    const [theme, setTheme] = useContext(ThemeDataContext)
    console.log(theme)

    const ChangeTheme = () => {
        const data = setTheme(prev => (prev === "light" ? "dark" : "light"));
        console.log(data)
    }



    return (

        <button className='btn'
            onClick={ChangeTheme}>
            <SunMoon size={18} color="#008ECC" />
        </button>

    )
}

export default ThemeButton