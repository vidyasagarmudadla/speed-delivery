import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);


export const DataProvider = ({children}) =>{
    const [data, setData] = useState([]);

    //fetching all products fron api

    const fetchAllProducts = async ()=>{
        
        try {
            const response = await axios('https://fakestoreapi.in/api/products?limit=150');
            // console.log(response);
            const productsData = response.data.products
            setData(productsData);
        } catch (error) {
            console.log(error);
            
        }
    }

     const getUniqueCategory= (data, property) =>{
        // console.log(data);
        let newVal = data?.map((curEle)=>{
            return curEle[property]
        })
         newVal = ['All',...new Set(newVal) ]
         return newVal
    }

    const categoryByData = getUniqueCategory(data, "category")

    const brandOnlyData = getUniqueCategory(data, 'brand');

    return <DataContext.Provider value={{data, setData, fetchAllProducts, categoryByData, brandOnlyData}}>
        {children}
    </DataContext.Provider>
}


export const getData=()=> useContext(DataContext)