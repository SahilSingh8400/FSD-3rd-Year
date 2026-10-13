import React, { useEffect, useState } from 'react'

function FetchProducts() {
    const [products , setProducts] = useState([])


    useEffect(() => {

        async function fetchdata(){
            try {
                const response = await fetch("https://fakestoreapi.noksha.dev/api/wishlists")
                const jsonData = await response.json() 
                console.log(jsonData)
                setProducts(jsonData)

            } catch (error) {
                console.log(error)
            }
        }
        fetchdata() 
    },[])
  return (
    <div>
      <h2>Products</h2>
      
    </div>
  )
}

export default FetchProducts