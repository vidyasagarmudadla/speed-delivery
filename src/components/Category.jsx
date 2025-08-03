import React from 'react'
import {  getData } from '../context/DataContext'
import { useNavigate } from 'react-router-dom';

const Category = () => {

    const {data} = getData();
    const navigate = useNavigate()

     const getUniqueCategory= (data, property) =>{
        // console.log(data);
        let newVal = data?.map((curEle)=>{
            return curEle[property]
        })
         newVal = [...new Set(newVal) ]
         return newVal
    }
    
    const categoryByData = getUniqueCategory(data, "category")
    
  return (
    <div className='bg-[#101829]'>
      <div className='max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4'>
        {
            categoryByData?.map((item,index) =>{
                return <div key={index}>
                    <button className='uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white px-3 py-1 rounded-md' onClick={()=>navigate(`/category/${item}`)}>{item}</button>
                </div>
            })
        }
      </div>
    </div>
  )
}

export default Category
