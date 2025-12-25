import React from "react";
import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { TiThMenuOutline } from "react-icons/ti";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburgerBold } from "react-icons/pi";
import "./Category.css";
const Category = ({ setCategory }) => {
  return (
    <>
      <div className="All">
        <div className="first1" onClick={() => setCategory("All")}>
          <TiThSmallOutline className="all" />
          <h3>ALL</h3>
        </div>
        <div className="first2" onClick={() => setCategory("b'fast")}>
          <MdFreeBreakfast className="all" />
          <h3>b'fast</h3>
        </div>
        <div className="first3" onClick={() => setCategory("Soup")}>
          <LuSoup className="all" />
          <h3>Soup</h3>
        </div>
        <div className="first4" onClick={() => setCategory("Pasta")}>
          <CiBowlNoodles className="all" />
          <h3>Pasta</h3>
        </div>
        <div className="first5" onClick={() => setCategory("Menu")}>
          <TiThMenuOutline className="all" />
          <h3>Menu</h3>
        </div>
        <div className="first6" onClick={() => setCategory("Pizza")}>
          <GiFullPizza className="all" />
          <h3>Pizza</h3>
        </div>
        <div className="first7" onClick={() => setCategory("Burger")}>
          <PiHamburgerBold className="all" />
          <h3>Burger</h3>
        </div>
      </div>
    </>
  );
};

export default Category;
