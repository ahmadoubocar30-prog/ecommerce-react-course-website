import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function ProductList(){
    const [products, setProducts]= useState([]);
    const [loading, setLoading]= useState(true);
    const [error, setError]= useState(null)

    useEffect(() =>{

          const fetchProducts = async () =>{
            try {
              const response = await fetch('http://127.0.0.1:8000/api/products');
              if(!response.ok) {
                throw new Error(`Erreur HTTP : ${response.status}` )  }
                const data= await response.json();
                setProducts(data);
                
            } catch (error) {
                console.error("Erreur de conexxion a l'API :", err);
                setError(err.message)
            } finally {
                setLoading(false)
            }
          };
          fetchProducts();  
    },[]);

     {loading && <p> Chargement des produits...</p> }
     { error && <p>Error: {error} </p> }

    return (
         <div className="container">
                <h2 className="page-title">Our Products</h2>
                <div className="product-grid">

                    {products.map(product => (
                        <div className="product-card" key={product.id}> 
                         <img src={product.image}  className="product-card-image"/>
                         <div className="product-card-content">
                            <h3 className="product-card-name">{product.name} </h3>
                            <p className="product-card-price">{product.price}$ </p>
                            <div className="product-card-actions">
                                 <Link className="btn btn-secondary"> view details</Link>
                                  <button className="btn btn-primary"> Add to card</button>
                            </div>
                           
                         </div>
                         </div>
                    ))}
                </div>

            </div>
    )
    
    



}