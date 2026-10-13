
import React, { useEffect, useState } from 'react';

function FetchProducts() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function fetchdata() {
            try {
                const response = await fetch(
                    "https://fakestoreapi.com/products"
                );

                const data = await response.json();
                console.log(data);
                setProducts(data);
            }
            catch (error) {
                console.log(error);
            }
        }

        fetchdata();
    }, []);

    return (
        <div>
            <h2>Products</h2>

            {products.map((product) => (
                <div className="product">
                    <img src={product.image} alt={product.title} />

                    <h3>{product.title}</h3>

                    <p>{product.description}</p>

                    <p>Category: {product.category}</p>

                    <h4>Price: ${product.price}</h4>

                    <p>
                        Rating: {product.rating.rate} ⭐
                    </p>
                    <button>Add To Cart</button>
                </div>
            ))}
        </div>
    );
}

export default FetchProducts;
