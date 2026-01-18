import React, { useState } from 'react'
import axios from 'axios'
export default function Login() {
    const [email, setEmail] = useState("")
    const [Password, setPassword] = useState("")
    function handleLogin(e) {
        e.preventDefault()
        console.log(email, Password)
        axios.post("api", { email, Password })
            .then((res) => {
                console.log(res)
            })
        setEmail("")
        setPassword("")
    }
    return (
        <div>
            <form onSubmit={handleLogin} className='form-container'>
                <div className='form-field'>
                    <label htmlFor="">Email</label>
                    <input
                        type="text"
                        value={email}
                        placeholder='Enter email'
                        name="email"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className='form-field'>
                    <label htmlFor="">Password</label>
                    <input
                        type="text"
                        value={Password}
                        placeholder='Enter Password'
                        name='password'
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button>Submit</button>
            </form>
        </div>
    )
}
