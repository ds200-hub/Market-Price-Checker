import { Link, useNavigate } from "react-router-dom";
import "../Css/Auth.css";
import { useState } from "react";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import axios from "axios";
import { handleError, handleSuccess } from "../Utils/toatMessage";

function Signup() {
    const navigate = useNavigate();
    const [inputValue, setInputValue] = useState({
        ShopName: "",
        Name: "",
        Email: "",
        Password: "",
    });
    
    const { ShopName, Name, Email, Password } = inputValue;

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleOnSubmit = async (e) => {
        try {
            e.preventDefault();
            const { data } = await axios.post(
                `${BASE_URL}/Signup`,
                { ...inputValue },
                { withCredentials: true },
            );
            const { success, message } = data;
            if (success) {
                handleSuccess(message);
                setTimeout(() => {
                    navigate("/ShopkeeperWrapper", { replace: true });
                }, 1000);
            } else {
                handleError(message);
            }
        } catch (error) {
            console.log("status", error.response?.data?.success);
            console.log("message", error.response?.data?.message);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <header className="brand-header">
                    <img src="VegeCart.png" alt="VegeCart Logo" className="brand-logo" />
                    <h1 className="brand-title">Market Price Checker</h1>
                </header>

                <main className="form-container">
                    <h2 className="login-heading">Sign Up</h2>

                    <form onSubmit={handleOnSubmit} className="login-form">
                        <div className="input-group">
                            <i className="fa-solid fa-shop input-icon"></i>
                            <input
                                type="text"
                                name="ShopName"
                                value={ShopName}
                                placeholder="Shop Name"
                                onChange={handleOnChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <i className="fa-solid fa-user input-icon"></i>
                            <input
                                type="text"
                                name="Name"
                                value={Name}
                                placeholder="Full Name"
                                onChange={handleOnChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <i className="fa-regular fa-envelope input-icon"></i>
                            <input
                                type="email"
                                name="Email"
                                value={Email}
                                placeholder="Enter Email Address"
                                onChange={handleOnChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <i className="fa-solid fa-lock input-icon"></i>
                            <input
                                type="password"
                                name="Password"
                                value={Password}
                                placeholder="Password"
                                onChange={handleOnChange}
                                required
                            />
                        </div>

                        <button className="submit-btn" type="submit">Sign Up</button>
                    </form>

                    <p className="signup-prompt">
                        Already have an account? <Link className="auth-link" to="/Login">Log In</Link>
                    </p>
                </main>
            </div>
        </div>
    );
}

export default Signup;