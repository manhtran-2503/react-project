import { Header } from "../../components/Header";
import "./NotFound.css";

export function NotFoundPage({ cart }) {
  return (
    <>
      <title>404 Not Found</title>
      <Header cart={cart} />
      <div className="not-found">
        <p>404 Not Found</p>
      </div>
    </>
  );
}
