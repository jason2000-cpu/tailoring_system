import { useQuery } from "@apollo/client";
import  { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GET_FINANCIAL_SUMMARY_QUERY } from "../../../mutations/financialRecords";
import { ScaleLoader } from "react-spinners";

const IncomeExpenseProfitChart = () => {
  const [timeframe, setTimeframe] = useState("DAILY");
  const [ financialData, setFinancialData ] = useState([]);

  const { data, loading, error } = useQuery(GET_FINANCIAL_SUMMARY_QUERY, {
    variables: { input: { groupBy: timeframe }}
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
      const formattedData = formatData(data.financialSummary.data);
      setFinancialData(formattedData)
    }
  }, [data])

  // const currentData = financialData[timeframe];
  // console.log("CURRENT DATA", financialData)

  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-lg font-semibold text-custom-black">Income, Expenses &amp; Profit</h2>
        <div className="flex space-x-2">
          {["DAILY", "MONTHLY", "YEARLY"].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                timeframe === tf ? "bg-green-600 text-white" : "text-green-600 border border-green-200 hover:bg-green-50"
              }`}
            >
              {tf.charAt(0).toUpperCase() + tf.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {
        loading ? (
          <div className="flex justify-center items-center h-[350px]">
            <ScaleLoader size={20} color="#1C4532" />
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-[350px] text-danger text-sm">
            <span>{ error.message }</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
              <BarChart data={financialData[timeframe.toLowerCase()]} margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF2F7" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#1C4532" name="Income" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#DC2626" name="Expenses" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" fill="#37517E" name="Profit" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
        )
      }
    </div>
  );
};

export default IncomeExpenseProfitChart;
