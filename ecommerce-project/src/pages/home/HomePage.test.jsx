import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { HomePage } from "./HomePage";
import userEvent from "@testing-library/user-event";
import axios from "axios";

vi.mock("axios");

describe("HomePage component", () => {
  let loadCart;

  let user;

  beforeEach(() => {
    loadCart = vi.fn();
    user = userEvent.setup();

    axios.get.mockImplementation((urlPath) => {
      if (urlPath === "/api/products") {
        return {
          data: [
            {
              keywords: ["socks", "sports", "apparel"],
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87,
              },
              priceCents: 1090,
              createdAt: "2026-02-09T14:43:32.430Z",
              updatedAt: "2026-02-09T14:43:32.430Z",
            },
            {
              keywords: ["sports", "basketballs"],
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127,
              },
              priceCents: 2095,
              createdAt: "2026-02-09T14:43:32.431Z",
              updatedAt: "2026-02-09T14:43:32.431Z",
            },
          ],
        };
      }
    });
  });

  it("displays the products correct", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
      </MemoryRouter>,
    );

    const productContainer = await screen.findAllByTestId("product-container");

    expect(productContainer.length).toBe(2);

    expect(
      within(productContainer[0]).getByText(
        "Black and Gray Athletic Cotton Socks - 6 Pairs",
      ),
    ).toBeInTheDocument();

    expect(
      within(productContainer[1]).getByText("Intermediate Size Basketball"),
    ).toBeInTheDocument();
  });

  it("Add to Cart button works", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
      </MemoryRouter>,
    );

    const productContainer = await screen.findAllByTestId("product-container");

    const firstAddToCartBtn = within(productContainer[0]).getByTestId(
      "add-to-cart-button",
    );
    const secondAddToCartBtn = within(productContainer[1]).getByTestId(
      "add-to-cart-button",
    );

    expect(firstAddToCartBtn).toBeInTheDocument();
    expect(secondAddToCartBtn).toBeInTheDocument();

    await user.click(firstAddToCartBtn);
    expect(axios.post).toHaveBeenNthCalledWith(1, "/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
    });

    await user.click(secondAddToCartBtn);
    expect(axios.post).toHaveBeenNthCalledWith(2, "/api/cart-items", {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 1,
    });

    expect(loadCart).toHaveBeenCalledTimes(3);
  });

  it("Update quantity before add to cart", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCart} />
      </MemoryRouter>,
    );

    const productContainers = await screen.findAllByTestId("product-container");

    const firstProductQuantitySelector = within(
      productContainers[0],
    ).getByTestId("product-quantity-container");
    expect(firstProductQuantitySelector).toBeInTheDocument();

    const firstProductAddToCartButton = within(
      productContainers[0],
    ).getByTestId("add-to-cart-button");
    expect(firstProductAddToCartButton).toBeInTheDocument();

    await user.selectOptions(firstProductQuantitySelector, "2");

    expect(firstProductQuantitySelector).toHaveValue("2");

    await user.click(firstProductAddToCartButton);

    expect(axios.post).toHaveBeenNthCalledWith(3, "/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
    });

    expect(loadCart).toHaveBeenCalled();

    const secondProductQuantitySelector = within(
      productContainers[0],
    ).getByTestId("product-quantity-container");
    expect(secondProductQuantitySelector).toBeInTheDocument();

    const secondProductAddToCartButton = within(
      productContainers[0],
    ).getByTestId("add-to-cart-button");
    expect(secondProductAddToCartButton).toBeInTheDocument();

    await user.selectOptions(secondProductQuantitySelector, "3");

    expect(secondProductQuantitySelector).toHaveValue("3");

    await user.click(secondProductAddToCartButton);

    expect(axios.post).toHaveBeenNthCalledWith(4, "/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 3,
    });

    expect(loadCart).toHaveBeenCalled();
  });
});
