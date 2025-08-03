import React from 'react'
import { getData } from '../context/DataContext';

const FilterSection = ({search, setSearch, brand, setBrand, category, setCategory, priceRange, setPriceRange, handleCategoryChange, handleBrandChange}) => {

  const { categoryByData, brandOnlyData } = getData();


  return (
    <div className='bg-gray-100 mt-10 p-4 rounded-md h-max hidden md:block'>
      <input type='text' placeholder='Search....' 
      className='bg-white p-2 rounded-md border-gray-400 border-2'
      value={search} onChange={(e)=>setSearch(e.target.value)}/>
      {/* category by data */}
      <h1 className='mt-5 font-semibold text-xl'>Category</h1>
      <div className='flex flex-col gap-2 mt-3'>
        {
          categoryByData?.map((item, index) => {
            return <div key={index} className='flex gap-2'>
              <input type='checkbox' name={item} value={item} checked={category === item} onChange={handleCategoryChange}/>
              <button className='cursor-pointer uppercase'>{item}</button>
            </div>
          })
        }
      </div>
      {/* brand only data */}
      <h1 className='mt-5 font-semibold text-xl mb-3'>Brand</h1>
      <select name='' id='' className='bg-white w-full p-2 border-gray-200 border-2 rounded-md'
      value={brand} onChange={handleBrandChange}>
        {
          brandOnlyData.map((item, index) => {
            return <option key={index} value={item}>{item.toUpperCase()}</option>
          })
        }
      </select>
      {/* price rangr */}
      <h1 className='mt-5 font-semibold text-xl mb-3'>Price Range</h1>
      <div className='flex flex-col gap-2'>
        <label htmlFor=''>Price Range: RS{priceRange[0]} - RS{priceRange[1]}</label>
        <input type='range' name='' id='' value={priceRange[1]} onChange={(e)=>setPriceRange([priceRange[0], Number(e.target.value)])} className='transition-all'/>
      </div>
        <button className='bg-red-500 text-white rounded-md px-3 py-1  mt-5 cursor-pointer'
        onClick={()=>{setSearch(''); setCategory('All'); setPriceRange([0, 5000]); setBrand('All')}}>Reset Filters</button>
    </div>
  )
}

export default FilterSection
