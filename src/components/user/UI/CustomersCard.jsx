import { useQuery } from "@apollo/client";
import { GET_BUSSINESS_CUSTOMERS_QUERY } from "../../../mutations/customers";
import StatCard from "../../UI/StatCard";

function CustomersCard() {
  const { data, loading, error } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY);

  if (error) console.log(error);

  const value = data?.getBusinessClients?.data?.length ?? 0;

  return (
    <StatCard
      icon="/static/images/customers.png"
      iconAlt="Customers"
      label="Total Customers"
      value={value}
      path="/customers"
      loading={loading}
    />
  );
}

export default CustomersCard;
