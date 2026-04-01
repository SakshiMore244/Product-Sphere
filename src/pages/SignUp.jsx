import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const SignUp = () => {

    const userDetail = {
        name: '',
        email: '',
        password: ''
    }

    const [data, setData] = useState(userDetail)
    const navigate = useNavigate();

    const handleInput = (event) => {
        console.log(event.target.value)
        console.log(event.target.name)
        const name = event.target.name;
        const value = event.target.value;

        setData({ ...data, [name]: value })
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        if (data.name == "" || data.email == "" || data.password == "") {
            alert("Please enter correct details")
        }
        else {
            const getData = JSON.parse(localStorage.getItem("user") || "[]")
            let arr = [];
            arr = [...getData];
            arr.push(data)
            const setData = localStorage.setItem("user", JSON.stringify(arr))
            alert("Signup Successfully");
            navigate("/login")
        }
    }

    return (
        <div className="Signup-main-container-wrapper">
            <div className="signup-container">
                <h2>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Full Name</label>
                        <input type="text" name="name" placeholder="Enter your full name" required onChange={handleInput} />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="Enter your email" required onChange={handleInput} />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Create password" required onChange={handleInput} />
                    </div>
                    <div className="input-group">
                        <label>Confirm Password</label>
                        <input type="password" name="password" placeholder="Confirm password" required onChange={handleInput} />
                    </div>
                    <button type="submit" className="btn-login">Sign Up</button>
                    <div className="login-link">
                        Already have an account? <Link to='/login'>Login</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SignUp