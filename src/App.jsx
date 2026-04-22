import React from "react";
import CardList from "./Components/CardList";
import image from "./assets/donw.jpg";
import im from "./assets/im.png";
import img from "./assets/img.png";
import "../src/Components/CardList.css";

const App = () => {
  return (
    <div className="containerr">
      <CardList
        image={image}
        title="Web Development"
        price={6.99}
        description="This is a Picture of WebDevelopment"
        buttonText="Buy Now"
      />
      <CardList
        image={im}
        title="Muzammil Ali"
        price={30.99}
        description="This is Pic of Muzammil Ali"
        buttonText="Buy Now"
      />
      <CardList
        image={img}
        title="Good Item"
        price={50.99}
        description="This is a Picture of a Good Item"
        buttonText="Buy Now"
      />
    </div>
  );
};

export default App;
