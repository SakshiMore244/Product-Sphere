import React from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {

    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/")

    }

    return (
        <button className='logout-btn'
            onClick={logout}>
            LogOut
        </button>
    )
}

export default Logout