import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BASEURL from '../services/Baseurl'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Update = () => {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch user data on mount
  useEffect(() => {
    axios.get(`${BASEURL}/all-user/${id}`)
      .then(res => setValues(res.data))
      .catch(err => console.log(err));
  }, [id]);
  console.log(values);
  

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(`${BASEURL}/all-user/${id}`, values)
      .then(res => {
        console.log("User updated:", res.data);
        navigate('/');
      })
      .catch(err => console.log(err));
  };

  return (
    <div className='d-flex vh-200 justify-content-center align-items-center bg-light'>
      <div className='w-50 border bg-white shadow px-5 pt-5 rounded'>
        <h3 className='mb-3 ' style={{ color: 'grey' }}>Update User Details</h3>

        <form onSubmit={handleSubmit}>
          <div className='mb-2'>
            <label htmlFor="name">Name:</label>
            <input 
              type="text" 
              name='name' 
              className='form-control'  
              placeholder='Enter name' 
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
            />
          </div>

          <div className='mb-2'>
            <label htmlFor="email">Email:</label>
            <input 
              type="text" 
              name='email' 
              className='form-control'  
              placeholder='Enter email' 
              value={values.email}
              onChange={(e) => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className='mb-2'>
            <label htmlFor="phone">Phone:</label>
            <input 
              type="text" 
              name='phone' 
              className='form-control'  
              placeholder='Enter phone number' 
              value={values.phone}
              onChange={(e) => setValues({ ...values, phone: e.target.value })}
            />
          </div>

          <div className='mt-3 mb-4'>
            <button type="submit" className='btn btn-success'>Update</button>
            <Link to={'/'} className='btn btn-primary ms-3'>Back</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Update
