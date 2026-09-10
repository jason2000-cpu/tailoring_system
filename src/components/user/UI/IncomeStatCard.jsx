import { useQuery } from "@apollo/client";
import { useContext } from "react";
import { GET_LAST_30D_INCOME } from "../../../mutations/income";
import AppContext from "../../../contexts/app/AppContext";
import StatCard from "../../UI/StatCard";

function IncomeStatCard() {
  const { data, loading, error } = useQuery(GET_LAST_30D_INCOME);
  const { currency } = useContext(AppContext);

  if (error) console.log(error);

  const total = data?.getLast30DaysIncome?.total ?? 0;

  return (
    <StatCard
      icon="/static/images/income.png"
      iconAlt="Income"
      label="Last 30 Days Income"
      value={`${currency}. ${total.toLocaleString("en-KE")}`}
      path="/exp-inc"
      loading={loading}
    />
  );
}

export default IncomeStatCard;
