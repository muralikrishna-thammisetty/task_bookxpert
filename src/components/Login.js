import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
function Login() {
    const [username, setUsername] = useState()
    const [password, setPassword] = useState()
const navigate = useNavigate();

    const handleSubmit=()=>{
        console.log(username,password)
        if (username==="murali" && password==="123") {
            localStorage.setItem("user name" ,username)
            navigate('/employeesview');
        } else {
            window.alert("pls enter valid username or password")
        }
    }
    return (
        <div className='login-wrapper'>
            <div className='login-box'>
                <div className='m-2'>

                    <input type='text'
                        placeholder='USER NAME'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    ></input>
                </div>
                <div className='m-2'>

                    <input type='password'
                        placeholder='PASSWORD'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    ></input>
                </div>
                <div className='login-btn'>
                    <button className='btn btn-primary ' onClick={handleSubmit}>Login</button>
                </div>
            </div>
        </div>
    )
}

export default Login
