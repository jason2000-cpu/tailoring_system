
import { useQuery } from "@apollo/client";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { useNavigate } from "react-router";
import { GET_BUSSINESS_ORDERS_QUERY } from "../../../mutations/ordersMutations";


function PendingOrdersCard() {
    const navigate = useNavigate();
    const [ val, setVal ] = useState('')
    const { data, error } = useQuery(GET_BUSSINESS_ORDERS_QUERY);


    useEffect(() => {
        if(data) {
        const { businessOrders } = data.getBusinessOrders;
        // console.log("BUSINESS ORDERS:::::", businessOrders)
        const orders = businessOrders?.filter(order => order.completionStatus !== "Complete")
        setVal(orders?.length)

        }
        if(error) console.log(error)
    }, [data, error])


    return (
        <div className=" h-fit  md:w-64 border rounded">
            <div className="flex items-center space-x-10  md:space-x-0 justify-between  px-2 py-1">
                <div>
                    <img className="h-10 w-10" src={`/static/images/pendingOrders.png`} alt={"Orders"} />
                </div>
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-2xl font-raleway">{val}</span>
                    <span className="text-sm">Active Orders</span>
                </div>
            </div>
            <div onClick={() => navigate("/orders")} className="flex cursor-pointer  mt-2 justify-between items-center py-1 px-1  border-t">
                <span>View Details</span>
                <MdOutlineArrowRightAlt size={20} />
            </div>
        </div>
    )
}


PendingOrdersCard.propTypes = {
    stat: PropTypes.shape({
        name: PropTypes.string.isRequired,
        img: PropTypes.string.isRequired,
        path: PropTypes.string.isRequired,
        stat: PropTypes.string.isRequired
    })
}
export default PendingOrdersCard;