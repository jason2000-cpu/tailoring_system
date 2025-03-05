
import { useQuery } from "@apollo/client";
import { useContext, useEffect, useState } from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { useNavigate } from "react-router";
import { GET_LAST_30D_EXPENSES } from "../../../mutations/expensesMutations";
import AppContext from "../../../contexts/AppContext";


function ExpensesStatCard() {
  const navigate = useNavigate();
  const [ val, setVal ] = useState('')
  const { data, error, } = useQuery(GET_LAST_30D_EXPENSES);
  const { currency } = useContext(AppContext);


  useEffect(() => {
    if(data) {
    //   console.log(data.getLast30DaysIncome)
      const { total } = data.getLast30DaysExpenses;
      setVal(total)

    }
    if(error) console.log(error)
  }, [data, error])


    return (
        <div className=" h-fit  md:w-64 border rounded">
            <div className="flex items-center space-x-10  md:space-x-0 justify-between  px-2 py-1">
                <div>
                    <img className="h-10 w-10" src={`/static/images/expenses.png`} alt={"Expenses"} />
                </div>
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-2xl font-raleway">{currency}. {val.toLocaleString("en-KE")}</span>
                    <span className="text-sm">Last 30 Days Expenses</span>
                </div>
            </div>
            <div onClick={() => navigate("/exp-inc")} className="flex cursor-pointer  mt-2 justify-between items-center py-1 px-1  border-t">
                <span>View Details</span>
                <MdOutlineArrowRightAlt size={20} />
            </div>
        </div>
    )
}


export default ExpensesStatCard;