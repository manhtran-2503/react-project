import { NavLink, Link, useNavigate } from "react-router";
import { useState } from "react";
import { useSearchParams } from "react-router";
import "./Header.css";
import cartIcon from "../assets/images/icons/cart-icon.png";
import logoWhite from "../assets/images/icons/logo-white.png";
import searchIcon from "../assets/images/icons/search-icon.png";

export function Header({ cart }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  let searchText = searchParams.get("search");

  const [searchValue, setSearchValue] = useState(searchText || "");

  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  const saveSearchValue = (event) => {
    setSearchValue(event.target.value);
  };

  const searchProduct = () => {
    if (searchValue != "" && searchValue.indexOf(" ") != 0) {
      navigate(`/?search=${searchValue}`);
      console.log(searchValue);
    }
  };

  const searchProductOnKeyDown = (event) => {
    if (event.key === "Enter") {
      searchProduct();
    }
  };

  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src={logoWhite} />
          <img className="mobile-logo" src="images/mobile-logo-white.png" />
        </NavLink>
      </div>

      <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          value={searchValue}
          onChange={saveSearchValue}
          onKeyDown={searchProductOnKeyDown}
        />

        <button className="search-button" onClick={searchProduct}>
          <img className="search-icon" src={searchIcon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={cartIcon} />
          <div className="cart-quantity">{totalQuantity || 0}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}
