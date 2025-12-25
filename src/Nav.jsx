import React, { useContext } from "react";
import "./Nav.css";
import { IoFastFoodSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { LuBaggageClaim } from "react-icons/lu";
import { CartContext } from "./CartContext";
// function Nav({ searchTerm, setSearchTerm }) {
function Nav({ searchQuery, setSearchQuery }) {
  const { toggleCart } = useContext(CartContext);
  return (
    <>
      <div className="First">
        <IoFastFoodSharp className="Food" />
        <input
          // type="text"
          // placeholder="search items...."
          // value={searchTerm}
          // onChange={(e) => {
          //   setSearchTerm(e.target.value);
          //   console.log("Nav onChange ->", e.target.value);
          // }}
          typr="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search.........."
        ></input>
        <FaSearch className="search" />
        <LuBaggageClaim className="Bag" onClick={toggleCart} />
      </div>
    </>
  );
}

export default Nav;
