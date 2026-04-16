import axios from 'axios';
import React, { useEffect, useState } from 'react'

function AxioGet() {
    const [users,setUsers] = useState([]);
    useEffect(()=>{
        axios.get('https://fakestoreapi.com/products')
        .then(res=>{
            setUsers(res.data);
        })
        .catch(err=>{
            console.error("Error fetching the data "+err);
        })
    },[]);

    const handleDelete = (id)=>{
        axios.delete(`https://fakestoreapi.com/products${id}`)
        .then(res=>{
            alert('User Deleted Successfully');
            const filterUser = users.filter(user=>user.id!==id);
            setUsers(filterUser);
        })
        .catch(err=>{
            console.error("Error deleting the data "+err);
        })
    }
     return (
    <div className='container'>
      <h2>Product List</h2>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>${item.price}</td>
              <td>
                <button
                  onClick={() => handleDelete(item.id)}
                  className='btn btn-danger'
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AxioGet;
