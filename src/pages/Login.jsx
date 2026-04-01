import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [msg, setMsg] = useState("")
    const navigate = useNavigate()

    const handleInput = (event) => {
        const value = event.target.value;
        const name = event.target.name;

        if ("email" == name) {
            setEmail(value)
        }
        if ("password" == name) {
            setPassword(value)
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        if (email == "" || password == "") {
            alert("Please Enter Details")
        }
        else {
            let getDetails = JSON.parse(localStorage.getItem("user"))
            getDetails.map((curValue) => {
                let storeEmail = curValue.email;
                let storePassword = curValue.password;

                if (storeEmail == email && storePassword == password) {
                    alert("Login Successfully")
                    navigate("/home")
                }
                else {
                    return setMsg("Invalid Email or password");
                }
            })
        }
    }

    return (

        <div className="Signup-main-container-wrapper">
            <div className="signup-container">
                <h2>LogIn into your Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="Enter your email" required onChange={handleInput} />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Enter password" required onChange={handleInput} />
                    </div>
                    <button type="submit" className="btn-login">Log In</button>
                    <p style={{ color: "red" }}>{msg}</p>
                    <div className="login-link">
                        New User? <Link to='/'>SignUp</Link>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default Login