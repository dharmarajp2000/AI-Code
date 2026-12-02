import React, { useState } from "react";
import "./LoginForm.css";


function LoginForm() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });


    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const validate = () => {
        let newErrors = {};
        if (!formData.email) {
            newErrors.email = "Email is required";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert("Login Successful");
        }
    }


    return (

        <div>
            <form className="login-form" onSubmit={handleSubmit} >

                <h2>Login Form</h2>

                <div className="input-group">
                    <input type="text"
                        name="email"
                        placeholder="Enter Your Email Address"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {
                        errors.email && (<p className="error"> {errors.email}</p>)
                    }
                </div>

                <div className="input-group">
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    {errors.password && (
                        <p className="error">{errors.password}</p>
                    )}
                </div>


                <button type="submit">Login</button>

            </form>
        </div>
    )

}


export default LoginForm;