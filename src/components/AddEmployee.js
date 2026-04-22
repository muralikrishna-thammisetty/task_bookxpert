import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from "axios"
function AddEmployee() {
    const [id, setId] = useState("")
    const [name, setName] = useState("")
    const [gender, setGender] = useState("")
    const [dob, setDob] = useState("")
    const [state, setState] = useState("")
    const [status, setStatus] = useState("")
    const [file, setFile] = useState()
    const navigate = useNavigate();
    const getFile = (e) => {
        e.preventDefault()
        setFile(URL.createObjectURL(e.target.files[0]))

    }
    const handleSubmit = () => {
        console.log("prod data", id, name, gender, dob,state, status, file)
        const productdata = {
            id, name, gender, dob,state, status, file
        }
        axios.post(`http://localhost:8000/posts`, productdata).then((resp) => {
            console.log(resp)
            navigate('/employeesview');
        }).catch((err) => {
            console.log(err)
        })
    }

    return (
        <div>
            <div>
                <label>id</label>
                <input value={id} onChange={(e) => { setId(e.target.value) }} type='number'></input>
            </div>
            <div>
                <label> profile img</label>
                     <img src={file}   width="70" height="70"></img>
                <input type='file' onChange={getFile}></input>
            </div>
            <div>
                <label>Name</label>
                <input value={name} onChange={(e) => { setName(e.target.value) }} type='text'></input>
            </div>
            <div>
                <label>Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="" disabled>Select an option</option>
                    <option value="male">male</option>
                    <option value="female">female</option>
                </select>
            </div>
             <div>
                <label>Date of birth</label>
                <input value={dob} onChange={(e) => { setDob(e.target.value) }} type='date'></input>
            </div>
             <div>
                <label>state</label>
                <select value={state} onChange={(e) => setState(e.target.value)}>
                    <option value="" disabled>Select an option</option>
                    <option value="AP">AP</option>
                    <option value="Telangana">Telangana</option>
                </select>
            </div>
            <div>
                <label>status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="" disabled>Select an option</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>
            
            <button className='btn btn-primary' onClick={handleSubmit}>Add Product</button>
            <Link to="/employeesview"><button className='btn btn-warning mx-3'>Back </button></Link>
        </div>
    )
}

export default AddEmployee
