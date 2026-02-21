import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Product } from "./Product";
import userEvent from "@testing-library/user-event";
import axios from "axios";

vi.mock("axios");

describe("Product component", () => {
  let product;
  let loadCart;
  let user;

  beforeEach(() => {
    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it("displays the product detail correctly", () => {
    render(<Product product={product} loadCart={loadCart} />);

    expect(
      screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs"),
    ).toBeInTheDocument();

    expect(screen.getByText("$10.90")).toBeInTheDocument();

    expect(screen.getByTestId("product-image")).toHaveAttribute(
      "src",
      "images/products/athletic-cotton-socks-6-pairs.jpg",
    );

    expect(screen.getByTestId("product-rating-stars")).toHaveAttribute(
      "src",
      "images/ratings/rating-45.png",
    );

    expect(screen.getByText("87")).toBeInTheDocument();
  });

  (it("adds product to the cart"),
    async () => {
      //const user = userEvent.setup();

      render(<Product product={product} loadCart={loadCart} />);

      await user.click(screen.getByTestId("add-to-cart-button"));

      expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 1,
      });

      expect(loadCart).toHaveBeenCalled();
    });

  it("displays quantity in product quantity selector", () => {
    render(<Product product={product} loadCart={loadCart} />);
    const quantitySelector = screen.getByTestId("product-quantity-container");
    expect(quantitySelector).toHaveValue("1");
  });

  it("select quantity in product quantity selector", async () => {
    //const user = userEvent.setup();
    render(<Product product={product} loadCart={loadCart} />);
    const quantitySelector = screen.getByTestId("product-quantity-container");
    await user.selectOptions(quantitySelector, "2");
    expect(quantitySelector).toHaveValue("2");
  });

  it("Add to cart button with new quantity", async () => {
    //const user = userEvent.setup();
    render(<Product product={product} loadCart={loadCart} />);
    await user.selectOptions(
      screen.getByTestId("product-quantity-container"),
      "3",
    );
    await user.click(screen.getByTestId("add-to-cart-button"));

    expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 3,
    });

    expect(loadCart).toHaveBeenCalled();
  });
});
