import { dateFormat } from "../../utils/dateTimeFormat";

export function DeliveryDate({ selectedDeliveryDate }) {
  return (
    <div className="delivery-date">
      Delivery date:{" "}
      {dateFormat(
        selectedDeliveryDate.estimatedDeliveryTimeMs,
        "dddd, MMMM DD",
      )}
    </div>
  );
}
