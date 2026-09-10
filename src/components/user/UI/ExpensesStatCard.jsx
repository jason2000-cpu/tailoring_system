import { useQuery } from "@apollo/client";
import { useContext } from "react";
import { GET_LAST_30D_EXPENSES } from "../../../mutations/expenses";
import AppContext from "../../../contexts/app/AppContext";
import StatCard from "../../UI/StatCard";

function ExpensesStatCard() {
  const { data, loading, error } = useQuery(GET_LAST_30D_EXPENSES);
  const { currency } = useContext(AppContext);

  if (error) console.log(error);

  const total = data?.getLast30DaysExpenses?.total ?? 0;

  return (
    <StatCard
      icon="/static/images/expenses.png"
      iconAlt="Expenses"
      label="Last 30 Days Expenses"
      value={`${currency}. ${total.toLocaleString("en-KE")}`}
      path="/exp-inc"
      loading={loading}
    />
  );
}

export default ExpensesStatCard;
