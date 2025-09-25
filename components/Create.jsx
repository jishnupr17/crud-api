import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BASEURL from '../services/Baseurl'

const Create = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!values.name || !values.email || !values.phone) {
    alert("All fields are required!");
    return;
  }

    axios.post(`${BASEURL}/all-user`, values)
      .then(res => {
        console.log("User created:", res.data);
        navigate('/');
      })
      .catch(err => {
        console.error("Error creating user:", err);
      });
  };

  return (
    <div className='d-flex vh-200 justify-content-center align-items-center bg-light'>
      <div className='w-50 border bg-white shadow px-5 pt-5 rounded'>
        <h3 className='mb-3 ' style={{ color: 'grey' }}>Add User Details</h3>
        
        <form onSubmit={handleSubmit}>
          <div className='mb-2'>
            <label htmlFor="name">Name:</label>
            <input 
              type="text" 
              name='name' 
              className='form-control'  
              placeholder='Enter name' 
              onChange={e => setValues({ ...values, name: e.target.value })} 
            />
          </div>

          <div className='mb-2'>
            <label htmlFor="email">Email:</label>
            <input 
              type="text" 
              name='email' 
              className='form-control'  
              placeholder='Enter email' 
              onChange={e => setValues({ ...values, email: e.target.value })} 
            />
          </div>

          <div className='mb-2'>
            <label htmlFor="phone">Phone:</label>
            <input 
              type="text" 
              name='phone' 
              className='form-control'  
              placeholder='Enter phone number' 
              onChange={e => setValues({ ...values, phone: e.target.value })} 
            />
          </div>

          <div className='mt-3 mb-4'>
            <button type="submit" className='btn btn-success'>Submit</button>
            <Link to={'/'} className='btn btn-primary ms-3'>Back</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Create
