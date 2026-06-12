import React from "react";
import { useLocation } from "react-router-dom";

const Success = () => {
  const location = useLocation();
  const product = location.state;

  return (
    <div>
      <h1>🎉 Order Successful!</h1>
      <img src={product.image} alt={product.name} width="150" />
      <h2>{product?.name}</h2>
      <p>₹{product?.price}</p>
    </div>
  );
};

export default Success;