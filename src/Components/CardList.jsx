import React from "react";
import "../Components/CardList.css";

const CardList = ({
  image = "https://via.placeholder.com/150",
  title = "NO Title",
  price = 0,
  description = "NO Description",
  buttonText = "Buy Now",
  // props destructuring
}) => {
  return (
    <div className="containerr">
      <div className="container">
        <img src={image} className="img" width={400} height={400} alt="" />
        <h1 className="">{title}</h1>
        <p className="">{description}</p>
        <h1 className="">${price.toFixed(2)}</h1>
        <button className="btn">{buttonText}</button>
      </div>
    </div>
  );
};

export default CardList;
