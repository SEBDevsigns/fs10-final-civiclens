import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

import PasswordInput from '../components/PasswordInput';
import Input from '../components/Input';



export default function RegisterForm() {
    const nav = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [error, setError] = useState('');

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    function matchCheck() {
        return (
            formData.password !== "" &&
            formData.confirmPassword !== "" &&
            formData.password === formData.confirmPassword
        );
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!matchCheck()) {
            alert("Passwords must match and cannot be empty.");
            return;
        }

        try {
            /* Call registerUser function and pass the useState of formData to it to register a user */
            await registerUser(formData);

            /* Redirect to Login and Pass the Email in the State property */
            nav('/login', {
                state: {
                    email: formData.email,
                }
            });
        }
        catch (err) {

        }
        console.log("Form submitted:", formData);
    }

    const passwordsMatch = matchCheck();

    return (
        <div className="reg-page">
            <form className="card form" onSubmit={handleSubmit}>
                <h1>Register a New Account</h1>
                <Input
                    className="inputCustom"
                    label="Full Name"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"

                />

                <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"

                />

                <PasswordInput
                    label="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                />

                <PasswordInput
                    label="Confirm Password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                />

                {formData.password || formData.confirmPassword ? (
                    <p style={{ color: passwordsMatch ? "green" : "red" }}>
                        {passwordsMatch ? "Passwords match" : "Passwords do not match"}
                    </p>
                ) : null}

                <button type="submit">Register</button>
            </form>
        </div>
    );
}




