import { useQuery } from "@apollo/client";
import { GET_BUSSINESS_ORDERS_QUERY } from "../../../mutations/orders";
import StatCard from "../../UI/StatCard";

function PendingOrdersCard() {
  const { data, loading, error } = useQuery(GET_BUSSINESS_ORDERS_QUERY);

  if (error) console.log("ERROR GETTING PENDING ORDERS >>>", error);

  const orders = data?.getBusinessOrders?.data?.filter(
    (order) => order.completionStatus !== "Complete"
  );

  return (
    <StatCard
      icon="/static/images/pendingOrders.png"
      iconAlt="Orders"
      label="Active Orders"
      value={orders?.length ?? 0}
      path="/orders"
      loading={loading}
    />
  );
}

export default PendingOrdersCard;
