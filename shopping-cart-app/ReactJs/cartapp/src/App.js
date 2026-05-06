import './App.css';
import { useContext, useEffect, useState } from 'react';
import "./App.css";
import axios from "axios";
import {CartContext} from './contexts/cartContext';
function App() {
  const [data, setData] = useState([]);
  const url = "http://localhost:8001"

  useEffect(() => {
    fetchData();
  }, [])

  const { dispatch } = useContext(CartContext);

  const fetchData = async () => {
    try {
      const response = await axios.get(url + '/products/get');
      setData(response.data);
      console.log(response.data)
    } catch (e) {
      alert("failed to load data")
    }
  }

  const addToCart = async (id) => {
    try {
      await axios.post(url + `/cart/add/${id}`);
      fetchData();
    } catch (e) {
      alert("failed to add product in the cart")
    }
  }




const updateQuantity = async(id,action)=>{
  try{
    await axios.patch(url+`/cart/update/${id}`,{action});
    dispatch({type:action,payload:id})
    fetchData();
  }catch(e){
    console.log(e.response)
    console.log(e.response.data.error);
  }
}

  const deleteFromCart = async (id) => {
    try {
      await axios.delete(url + `/cart/remove/${id}`);
      fetchData()
    } catch (e) {
      alert("failed to delete product")
    }
  }


  return (
    <>
      <div className="container">
        <h2>Shopping Cart 🛒</h2>
        <div className="cardContainer">
          {data.map((product) => (

            <div className="card" key={product._id}>
              <h3>{product.productName}</h3>
              <p>💰 Price: ₹{product.price}</p>

              <div className="actions">
                {product.inCart ? (
                  <>
                    <button onClick={() => updateQuantity(product._id, 'dec')}>➖</button>
                    <span>{product.cartQty}</span>
                    <button onClick={() => updateQuantity(product._id, 'inc')}>➕</button>
                    <button className="remove" onClick={() => deleteFromCart(product._id)} disabled={!product.inCart}>Remove</button>
                  </>
                ) : (
                  <button className="add" onClick={() => addToCart(product._id)} disabled={product.inCart}>Add to Cart</button>
                )}
              </div>
              <p>{product.quantity>0?`Product Quantity left :${product.quantity}`:(<p style={{color:"red",fontWeight:800,fontSize:14}}>out of stock</p>)}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;