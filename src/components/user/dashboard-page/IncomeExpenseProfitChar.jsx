import { useQuery } from "@apollo/client";
import  { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GET_FINANCIAL_SUMMARY_QUERY } from "../../../mutations/financialRecordsMutations";
import { ScaleLoader } from "react-spinners";

const IncomeExpenseProfitChart = () => {
  const [timeframe, setTimeframe] = useState("daily");
  const [ financialData, setFinancialData ] = useState([]);

  const { data, loading } = useQuery(GET_FINANCIAL_SUMMARY_QUERY, {
    variables: { groupBy:timeframe}
  });

  const formatData = (financialSummary) => {
    const dataSets = {
      daily: [],
      monthly: [],
      yearly: []
    };
  
    financialSummary.forEach(item => {
      const date = new Date(item.date);
      const day = date.toLocaleString("en-US", { weekday: "short" });
      const month = date.toLocaleString("en-US", { month: "short" });
      const year = date.getFullYear();
  
      dataSets.daily.push({
        name: day,
        income: item.income,
        expenses: item.expenses,
        profit: item.profit
      });
  
      // Group data by month (monthly)
      dataSets.monthly.push({
        name: month,
        income: item.income,
        expenses: item.expenses,
        profit: item.profit
      });
  
      // Group data by year (yearly)
      dataSets.yearly.push({
        name: year.toString(),
        income: item.income,
        expenses: item.expenses,
        profit: item.profit
      });
    });
  
    // You might want to return the data grouped and processed based on groupBy
    return dataSets;
  };
  

  useEffect(()=> {
    if(data && data.financialSummary) {
      console.log("FINANCIAL SUMMARY FETCHED::", data.financialSummary)
      const formattedData = formatData(data.financialSummary);
      console.log("FORMATED FINANANCIAL SUMMARY:::", formattedData)
      setFinancialData(formattedData)
    }
  }, [data])

  // const currentData = financialData[timeframe];
  console.log("CURRENT DATA", financialData)

  // if (loading) return <div>Loading ....</div>
  // if (error) return <div>Error fetching data: { error.message}</div>

  return (
    <div className="p-2 md:p-4">
      <div className="flex justify-end space-x-4 mb-4">
        {["daily", "monthly", "yearly"].map((tf) => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            className={`px-4 py-1 rounded ${
              timeframe === tf ? "bg-light-green text-custom-white" : "text-light-green border border-light-green"
            }`}
          >
            {tf.charAt(0).toUpperCase() + tf.slice(1)}
          </button>
        ))}
      </div>
      {
        loading ? (
          <div className="border border-custom-white shadow-md flex justify-center items-center h-[350px]">
            <ScaleLoader size={20} />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
              <BarChart data={financialData[timeframe]} margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#1C4532" name="Income" />
                <Bar dataKey="expenses" fill="#ff00006e" name="Expenses" />
                <Bar dataKey="profit" fill="#718096" name="Profit" />
              </BarChart>
            </ResponsiveContainer>
        )
      }
    </div>
  );
};

export default IncomeExpenseProfitChart;
