import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import BASEURL from '../services/Baseurl';
import axios from 'axios';

const Read = () => {
   const [data,setData]=useState([])
   const {id}=useParams();


 useEffect(() => {
  axios.get(`${BASEURL}/all-user/${id}`)
    .then(res => {
      setData(res.data);
      console.log("API response:", res.data); // ✅ log inside
    })
    .catch(err => console.log(err));
}, [id]);

  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-white'>
      <div className='w-50 border bg-white shadow p-5 pb-5 rounded'>
        <h3>User Details</h3>
        <div className='mb-2'>
          <strong>Name:{data.name}</strong>

        </div>
        <div className='mb-2'>
          <strong>Email:{data.email}</strong>

        </div>
        <div className='mb-2'>
          <strong>phone:{data.phone}</strong>

        </div>
        <div className='d-flex gap-4'>
          <Link to={`/update/${id}`} className='btn btn-primary'>Edit</Link>
        <Link to={'/'} className='btn btn-primary'>Back</Link>
        </div>

      </div>
      
    </div>
  )
}

export default Read
