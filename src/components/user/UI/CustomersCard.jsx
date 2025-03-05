import { useQuery } from "@apollo/client";
import { useEffect, useState } from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { useNavigate } from "react-router";
import { GET_BUSSINESS_CUSTOMERS_QUERY } from "../../../mutations/customersResolvers";


function CustomersCard() {
  const navigate = useNavigate();
  const [ val, setVal ] = useState('')
  const { data, error, } = useQuery(GET_BUSSINESS_CUSTOMERS_QUERY);


  useEffect(() => {
    if(data) {
      // console.log(data)
      const { businessClients } = data.getBusinessClients;
      setVal(businessClients?.length)

    }
    if(error) console.log(error)
  }, [data, error])


    return (
        <div className=" h-fit  md:w-64 border rounded">
            <div className="flex items-center space-x-10  md:space-x-0 justify-between  px-2 py-1">
                <div>
                    <img className="h-10 w-10" src={`/static/images/customers.png`} alt={"Customers"} />
                </div>
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-2xl font-raleway">{val}</span>
                    <span className="text-sm">Total Customers</span>
                </div>
            </div>
            <div onClick={() => navigate("/customers")} className="flex cursor-pointer  mt-2 justify-between items-center py-1 px-1  border-t">
                <span>View Details</span>
                <MdOutlineArrowRightAlt size={20} />
            </div>
        </div>
    )
}

export default CustomersCard;