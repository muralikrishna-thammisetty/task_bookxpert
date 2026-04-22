
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from "axios"

function EmployeesView() {
    const [searchtext, setSearchText] = useState("")
    const [apidata, setApidata] = useState([])
    const [data, setData] = useState([])
    const [selectedGender, setSelectedGender] = useState('All');
    const [filtrData,setFilterData]=useState([])
    const navigate = useNavigate();


    useEffect(() => {
        axios.get(`http://localhost:8000/posts`).then((resp) => {
            console.log(resp.data)
            setData(resp.data)
            setApidata(resp.data)
            setFilterData(resp.data)
        }).catch((err) => {
            console.log(err.message)
        })
    }, [])

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this item?")) {
            axios.delete(`http://localhost:8000/posts/${id}`)
                .then(response => {
                    axios.get(`http://localhost:8000/posts`).then((resp) => {
                        console.log(resp.data)
                        setData(resp.data)
                        setApidata(resp.data)
                        setFilterData(resp.data)
                    }).catch((err) => {
                        console.log(err.message)
                    })
                    navigate("/employeesview")
                })
                .catch(error => {
                    console.error('There was an error deleting the resource:', error.message);
                })


        } else {
            alert("Deletion cancelled.");
        }


    }

    useEffect(() => {
        console.log("search text", searchtext)
        const filtereddata = apidata.filter((item) => (
            item.name.toLowerCase().includes(searchtext.toLowerCase())
 
        ))
        setData(filtereddata)
          setSelectedGender("All");
    }, [searchtext])

    const handleGenderChange = (event) => {
        const newGender = event.target.value;
        setSelectedGender(newGender);


        if (newGender === 'All') {
            setData(filtrData);
        } 
        if (newGender === 'male') {
             const updatedData = filtrData.filter(
                (item) => item.gender === newGender
            );
            setData(updatedData);
        }
         if (newGender === 'female') {
             const updatedData = filtrData.filter(
                (item) => item.gender === newGender
            );
            setData(updatedData);
        }
    };

    useEffect(() => {
        const username = localStorage.getItem("user name")
        if (username !== "murali") {
            navigate("/")
        }
    }, [])


    return (
        <div>
            <h2>EMPLOYEE Table</h2>
            <div>
                <input type='text' value={searchtext} onChange={(e) => setSearchText(e.target.value)} placeholder='search employee...'></input>
            </div>
            <div className='text-end'>
                <button> <Link className='text-white btn btn-primary text-right' to={"/addemployee"}>Add Employee</Link></button>

            </div>
            <div className='my-2'>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="All"
                        checked={selectedGender === 'All'}
                        onChange={handleGenderChange}
                    />
                    All
                </label>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={selectedGender === 'male'}
                        onChange={handleGenderChange}
                    />
               Male
                </label>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={selectedGender === 'female'}
                        onChange={handleGenderChange}
                    />
                   Female
                </label>
            </div>
            <div>
                <h3 className='text-primary'>Total Employees: {data.length}</h3>
            </div>

            <table>
                <tr>
                    <th>Employee id</th>
                    <th>profile img</th>
                    <th>Name</th>
                    <th>Gender</th>
                    <th>Date of birth</th>
                    <th>state</th>
                    <th>status</th>
                    <th>Actions</th>


                </tr>
                {
                    data.length > 0 ? (data.map((item) => (
                        <tr>
                            <td>{item.id}</td>
                            <td>
                                <img src={item.file} width="70" height="70"></img>
                            </td>
                            <td>{item.name}</td>
                            <td>{item.gender}</td>
                            <td>{item.dob}</td>
                            <td>{item.state}</td>
                            <td>{item.status}</td>
                            <td>

                                <Link className='text-white' to={`/editemployee/${item.id}`}> <button className='btn btn-primary'>Edit</button></Link>

                                <button className='btn btn-danger mx-2' onClick={() => handleDelete(item.id)}>Delete</button>

                                <Link className='text-white' to={`/printemployee/${item.id}`}> <button className='btn btn-warning'>Print</button></Link>

                            </td>
                        </tr>
                    ))) : ("empty")
                }

            </table>

        </div>
    )
}

export default EmployeesView
