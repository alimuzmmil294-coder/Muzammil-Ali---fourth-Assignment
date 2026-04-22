import React from "react";
import "../Components/Card.css";
import Image from "../assets/donw.jpg";

const Card = () => {
  return (
    <div>
      <div className="card">
        <img
          src={Image}
          alt="Card Image"
          style={{ width: "100%", height: "200px" }}
        />
        <h1 className="data">Title : Web Development</h1>
        <p className="data">
          Web dev is a field in which we create fully functional websites.
        </p>
        <button className="btn">Learn More</button>
      </div>
    </div>
  );
};

export default Card;
