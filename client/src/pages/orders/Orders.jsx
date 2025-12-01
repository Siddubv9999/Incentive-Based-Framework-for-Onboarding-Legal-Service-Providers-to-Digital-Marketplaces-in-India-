import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Orders.scss";
import { ordersAPI } from "../../utils/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const currentUser = { id: 1, username: "Client", isSeller: false };

  useEffect(() => {
    (async () => {
      try {
        const res = await ordersAPI.getOrders();
        setOrders(res.data || []);
      } catch (e) {
        setOrders([]);
      }
    })();
  }, []);

  return (
    <div className="orders">
      <div className="container">
        <div className="title">
          <h1>Orders</h1>
        </div>
        <table>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            {<th>{currentUser.isSeller ? "Buyer" : "Seller"}</th>}
            <th>Actions</th>
          </tr>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>
                <img className="image" src={o.img} alt="" />
              </td>
              <td>{o.title}</td>
              <td>Rs. {o.price}</td>
              <td>{currentUser.isSeller ? o.buyerId : o.sellerId}</td>
              <td>
                <button onClick={async ()=>{try{await ordersAPI.deleteOrder(o._id);setOrders(orders.filter(x=>x._id!==o._id))}catch(e){}}}>Delete</button>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  );
};

export default Orders;
