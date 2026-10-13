
import React, { useEffect, useState } from 'react';

function FetchProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      try {
        const response = await fetch(
          "https://fakestoreapi.noksha.dev/api/wishlists"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const jsonData = await response.json();
        console.log(jsonData);

        setProducts(jsonData);
      } catch (error) {
        console.log(error);
      }
    }

    fetchdata();
  }, []);

  
return (
  <div>
    <h2>Products</h2>

    {products.map((product, index) => (
      <div key={product.id ?? index}>
        <h3>{product.title}</h3>
        <p>Price: ${product.price}</p>
      </div>
    ))}
  </div>
);

}

export default FetchProducts;
