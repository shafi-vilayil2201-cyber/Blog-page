import React, { useState, useEffect, } from 'react'

export const Blog = () => {
    const [data,setData]=useState([])

    useEffect(()=>{
        fetch("http://localhost:3000/tasks")
        .then(res=>res.json())
        .then(data => setData(data))
       
    },[])
  
  
    return (
    <>
        <div className="container mx-auto p-8 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 rounded-lg text-center">
            <div className="text-5xl font-extrabold mb-12 text-white">Blog</div>
            {data.map((item,index)=> (
                <div key={index} className="p-6 bg-white rounded-lg mt-6 transition-transform transform hover:shadow-lg hover:-translate-y-1">
                    <h1 className="font-bold text-3xl mb-3">{item.heading}</h1>
                    <p className="text-gray-700 text-sm">{item.task}</p>
                </div>
            ))}
        </div>
    </>
  )
}
