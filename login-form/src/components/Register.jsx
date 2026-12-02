import { useState } from "react";
// import "./Register.css";

function Register() {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        repassword: ""
    })

    const [errors, SetErrors] = useState({})

    const handleChange = (e) => {
        setFormData(
            {
                ...formData,
                [e.target.name]: e.target.value,
            }
        )

    }

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Form Submit Successfully")
    }


    return (<>

        <div>
            <form className="Register-form" onSubmit={handleSubmit}>

                <h2>
                    Register Form
                </h2>

                <div className="input-group">
                    <input type="text"
                        name="username"
                        placeholder="Enter username"
                        value={formData.username}
                        onChange={handleChange}
                    />
                    {
                        errors.username && (<p className="error"> {errors.username}</p>)
                    }
                </div>

                <div className="input-group">
                    <input type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {
                        errors.email && (<p className="error"> {errors.email}</p>)
                    }
                </div>

                <div className="input-group">
                    <input type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    {
                        errors.password && (<p className="error"> {errors.password}</p>)
                    }
                </div>

                <div className="input-group">
                    <input type="password"
                        name="repassword"
                        placeholder="Re-enter your password"
                        value={formData.repassword}
                        onChange={handleChange}
                    />
                    {
                        errors.repassword && (<p className="error"> {errors.repassword}</p>)
                    }
                </div>

                <button type="submit">Register</button>

            </form>
        </div>


    </>)
}

export default Register;