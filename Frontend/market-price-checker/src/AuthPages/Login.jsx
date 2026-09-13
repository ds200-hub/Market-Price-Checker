import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../Css/Auth.css";
import { useState } from "react";
import { handleSuccess, handleError } from "../Utils/toatMessage.js";
const BASE_URL = import.meta.env.VITE_BASE_URL;

function Login() {
    const navigate = useNavigate();
    const [inputValue, setInputValue] = useState({
        Email: "",
        Password: "",
    });

    const { Email, Password } = inputValue;

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(`${BASE_URL}/Login`, { ...inputValue }, { withCredentials: true });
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
            console.log("status is:", error.response?.status);
            console.log("success :", error.response?.data?.success);
            console.log("message :", error.response?.data?.message);
        }
    };

    const handleGuest = async () => {
        await axios.post(`${BASE_URL}/Logout`, {}, { withCredentials: true });
        navigate("/ShopkeeperWrapper");
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <header className="brand-header">
                    <img src="VegeCart.png" alt="VegeCart Logo" className="brand-logo" />
                    <h1 className="brand-title">Market Price Checker</h1>
                </header>

                <main className="form-container">
                    <h2 className="login-heading">Log In</h2>
                    
                    <form onSubmit={handleOnSubmit} className="login-form">
                        <div className="input-group">
                            <i className="fa-regular fa-envelope input-icon"></i>
                            <input
                                type="email"
                                placeholder="Enter Email Address"
                                name="Email"
                                value={Email}
                                onChange={handleOnChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <i className="fa-solid fa-lock input-icon"></i>
                            <input
                                type="password"
                                placeholder="Enter Password"
                                name="Password"
                                value={Password}
                                onChange={handleOnChange}
                                required
                            />
                        </div>

                        <button className="submit-btn" type="submit">Log In</button>
                    </form>

                    <p className="signup-prompt">
                        Don't have an account? <Link className="auth-link" to="/Signup">Sign Up</Link>
                    </p>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <button type="button" className="guest-btn" onClick={handleGuest}>
                        <i className="fa-solid fa-eye"></i>
                        <span>Continue as Guest</span>
                    </button>
                    
                    <p className="guest-info">Browse local vegetable prices without signing up.</p>
                </main>
            </div>
        </div>
    );
}

export default Login;