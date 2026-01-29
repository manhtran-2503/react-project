import dayjs from "dayjs";
import { dateFormat } from "../../utils/dateTimeFormat";

export function TrackingDetails({ order, productId }) {
  let selectedProduct = order.products.find((orderProduct) => {
    return orderProduct.product.id === productId;
  });

  const totalDeliveryTimeMs =
    selectedProduct.estimatedDeliveryTimeMs - order.orderTimeMs;

  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;

  if (deliveryPercent > 100) {
    deliveryPercent = 100;
  }

  let isPreparing = deliveryPercent < 33;
  let isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
  let isDelivered = deliveryPercent === 100;

  return (
    <>
      <div className="delivery-date">
        {deliveryPercent >= 100 ? "Delivered on" : "Arriving on"}{" "}
        {dateFormat(selectedProduct.estimatedDeliveryTimeMs, "dddd, MMMM DD")}
      </div>

      <div className="product-info">{selectedProduct.product.name}</div>

      <div className="product-info">Quantity: {selectedProduct.quantity}</div>

      <img className="product-image" src={selectedProduct.product.image} />

      <div className="progress-labels-container">
        <div className={`progress-label ${isPreparing && "current-status"}`}>
          Preparing
        </div>
        <div className={`progress-label ${isShipped && "current-status"}`}>
          Shipped
        </div>
        <div className={`progress-label ${isDelivered && "current-status"}`}>
          Delivered
        </div>
      </div>

      <div className="progress-bar-container">
        <div
          className="progress-bar"
          style={{ width: `${deliveryPercent}%` }}
        ></div>
      </div>
    </>
  );
}
