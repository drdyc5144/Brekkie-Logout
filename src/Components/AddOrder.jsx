import React from "react";
import styled from "styled-components";
import { GiScooter } from "react-icons/gi";
import Add from "../../src/assets/Add.jpg";
import { TiDeleteOutline } from "react-icons/ti";

const AddOrder = () => {
  return (
    <AddOrderContainer>
      <AddOrderHolder>
        <ImageHolder>
          <div className="icon">
            {" "}
            <TiDeleteOutline style={{ cursor: "pointer" }} />
          </div>
          <img src={Add} alt="" />
        </ImageHolder>

        <div className="Title">
          <h2>Gizdodo</h2>
          <p>
            <GiScooter /> from 20 - 25 min
          </p>
        </div>
        <div className="description">
          <p>Preppered Gizzard and plantains with Smoothies</p>
        </div>
        <div className="price">
          <h3>₦10,000</h3>
        </div>
        <div className="AddContainer">
          <div className="AddHolder">
            - <button>1</button> +
          </div>
          <button>Proceed to Checkout</button>
        </div>
      </AddOrderHolder>
    </AddOrderContainer>
  );
};

export default AddOrder;

const AddOrderContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: transparent;
`;

const AddOrderHolder = styled.div`
  width: 500px;
  height: 500px;
  min-height: max-content;
  display: flex;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  flex-direction: column;
  background-color: #ffffff;
  align-items: center;
  border-radius: 10px;

  .Title {
    width: 93%;
    height: 55px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .description {
    width: 93%;
    height: 65px;
    display: flex;
    align-items: center;

    p {
      width: 60%;
      color: #5f5d5de4;
    }
  }

  .price {
    width: 93%;
    height: 70px;

    h3 {
      margin-top: 0.6rem;
    }
  }
  .AddContainer {
    width: 80%;
    height: 55px;
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;

    button {
      height: 48px;
      width: 204px;
      cursor: pointer;
      border: none;
      color: white;
      background-color: #6b8e23;
      border-radius: 6px;
    }
  }

  .AddHolder {
    width: 167px;
    display: flex;
    height: 44px;
    align-items: center;
    justify-content: center;
    border: 0.1rem solid #bbbbbb;
    gap: 1.5rem;
    border-radius: 6px;
    cursor: pointer;

    button {
      height: 38px;
      width: 45px;
      cursor: pointer;
      color: #000000;
      background-color: white;
      border-radius: 6px;
      border: 0.1rem solid #bbbbbb;
    }
  }
`;

const ImageHolder = styled.div`
  width: 100%;
  height: 237px;
  display: flex;
  justify-content: center;
  background-color: #22b263;
  border-radius: 10px 10px 0 0;
  position: relative;

  .icon {
    display: flex;
    width: 90%;
    height: 70px;
    align-items: center;
    color: white;
    font-size: 2rem;
    justify-content: end;
    position: absolute;
  }

  img {
    width: 100%;
    height: 100%;
    border-radius: 10px 10px 0 0;
    object-fit: cover;
  }
`;
