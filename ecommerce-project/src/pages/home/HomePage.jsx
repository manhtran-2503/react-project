import { Header } from "../../components/Header";
import { ProductsGrid } from "./ProductsGrid";
import "./HomePage.css";
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  let search = searchParams.get("search");
  /*
  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    fetchProducts();
    loadCart();
  }, []);
*/
  useEffect(() => {
    const fetchProducts = async () => {
      let response;
      if (search) {
        response = await axios.get(`/api/products?search=${search}`);
      } else {
        response = await axios.get("/api/products");
      }
      setProducts(response.data);
    };
    fetchProducts();
    loadCart();
  }, [search]);

  return (
    <>
      <link rel="icon" type="images/svg+xml" href="home-favicon.png" />
      <title>Ecommerce Project</title>
      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
