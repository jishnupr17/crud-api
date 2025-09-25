import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BASEURL from '../services/Baseurl'
import { Link } from 'react-router-dom'

const Home = () => {
  const [data, setData] = useState([])

  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, [])

  const fetchUsers = () => {
    axios.get(`${BASEURL}/all-user`)
      .then(res => setData(res.data))
      .catch(err => console.log(err))
  }

  // Handle delete
  const handleDelete = (id) => {
    const confirmDelete = window.confirm('Would you like to delete this user?')
    if (confirmDelete) {
      axios.delete(`${BASEURL}/all-user/${id}`) // ✅ fixed endpoint
        .then(() => {
          // Remove deleted user from state
          setData(data.filter(user => user.id !== id))
        })
        .catch(err => console.log(err))
    }
  }

  return (
    <div className='d-flex flex-column justify-content-center align-items-center bg-light vh-200'>
      <h1>List Of Users</h1>
      <div className='w-75 rounded bg-white border shadow p-5'>
        <div className='d-flex justify-content-end mb-3'>
          <Link to={'/create'} className='btn btn-success'>Add +</Link>
        </div>

        <table className='table table-striped'>
          <thead>
            <tr>
              <td>ID</td>
              <td>Name</td>
              <td>Email</td>
              <td>Phone</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {
              data.length > 0 ? (
                data.map((item, index) => (
                  <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>
                      <Link to={`/read/${item.id}`} className='btn btn-sm btn-info me-2'>Read</Link>
                      <Link to={`/update/${item.id}`} className='btn btn-sm btn-warning me-2'>Update</Link>
                      <button onClick={() => handleDelete(item.id)} className='btn btn-sm btn-danger'>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">No users found</td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home
