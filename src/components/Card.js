import React, { useState } from "react";
import { Tooltip } from "@mui/material";
import { ReactComponent as CloseIcon } from "../assests/svg/close-dialog-icon.svg";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import "./Card.scss";
function Card(props) {
  const [counterData, changeCounterData] = useState(0);
  function close() {
    props.closePopup(false);
  }

  function incrementCounter()  {
    if(counterData < props.data.stock_quantity ){
      changeCounterData(counterData + 1)
    }
  }

  function decrementCounter() {
    if(counterData > 0){
      changeCounterData(counterData - 1)
    }
  }

  return (
    <div className="card">
      <div className="card-details">
        <Tooltip title="Close Dialog">
          <CloseIcon
            className="close-dialog-icon"
            onClick={() => {
              close();
            }}
            style={{ cursor: "pointer" }}
          />
        </Tooltip>
        <div className="product-image">
          <img src={props.data.product_image} alt="product_image"></img>
        </div>
        <div className="product-details">
          <h1 className="productName">{props.data.name}</h1>
          <p className="productDescription">
            Product description : {props.data.description} Lorem ipsum dolor sit
            amet, consectetur adipiscing elit. Nunc a sollicitudin eros. Aliquam
            euismod condimentum turpis, sed sagittis libero cursus ut.
            Suspendisse ut commodo nunc.
          </p>
          <h4 className="price">Rs {props.data.price}</h4>
          <div className="products-buy">
            <div className="counter">
              <RemoveIcon onClick={() => decrementCounter()}/>
              <span className="current-quantity">{counterData}</span>
              <AddIcon onClick={() => incrementCounter()}/>             
            </div>
            <button className="buy">Buy</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;