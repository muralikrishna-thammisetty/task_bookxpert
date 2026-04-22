import React, { useEffect, useState } from 'react'
import { useNavigate, useParams ,Link} from 'react-router-dom'
import axios from "axios"
function EditEmployee() {
    const { code } = useParams()
    const navigate = useNavigate();
    const [id, setId] = useState("")
    const [name, setName] = useState("")
    const [gender, setGender] = useState("")
    const [dob, setDob] = useState("")
    const [state, setState] = useState("")
    const [status, setStatus] = useState("")
    const [file, setFile] = useState("")

const getFile = (e) => {
        e.preventDefault()
        setFile(URL.createObjectURL(e.target.files[0]))

    }

    useEffect(() => {
        axios.get(`http://localhost:8000/posts/${code}`).then((resp) => {
            console.log("single user code", code)
            console.log("single user data", resp.data)
            setId(resp.data.id)
            setName(resp.data.name)
            setGender(resp.data.gender)
            setDob(resp.data.dob)
            setState(resp.data.state)
            setStatus(resp.data.status)
            setFile(resp.data.file)
        }).catch((err) => {
            console.log(err.message)
        })

    }, [])
    const handleSubmit = () => {
        const editeddata = {
            id, name, gender, dob, state, status, file
        }
        axios.put(`http://localhost:8000/posts/${code}`, editeddata).then((resp) => {
            navigate('/employeesview');
        }).catch((err) => {
            console.log(err.message)
        })
    }
    return (
        <div>
            <div>
                <label>id</label>
                <input value={id} onChange={(e) => { setId(e.target.value) }} type='number' disabled></input>
            </div>
            <div>
                <label>Name</label>
                <input value={name} onChange={(e) => { setName(e.target.value) }} type='text'></input>
            </div>
            <div>
                <label> profile img</label>
                 <img src={file}   width="70" height="70"></img>
                <input type='file' onChange={getFile}></input>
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
            <div>
                <button className='btn btn-primary' onClick={handleSubmit}> submit</button>
                  <Link to="/employeesview"><button className='btn btn-warning mx-3'>Back </button></Link>
            </div>
        </div>
    )
}

export default EditEmployee
