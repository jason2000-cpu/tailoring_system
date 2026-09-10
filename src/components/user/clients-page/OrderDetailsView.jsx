import { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_CLIENT_ORDER_QUERY } from "../../../mutations/orders";
import PropTypes from "prop-types";
import { ScaleLoadingSpinner } from "../UI/LoadingSpinner";
import { useAlert } from "../../../hooks/useAlert";


function OrderDetailsView({ clientId }) {
    const [ orders, setOrders ] = useState([]);
    const { data, error, loading } = useQuery(GET_CLIENT_ORDER_QUERY, {
        variables: { clientId: clientId }
    })
    const { notify } = useAlert();

    useEffect(() => {
        if(data) {
            const { data:orders } = data.getOrder
            setOrders(orders);
        }
        if(error) {
            notify(error.message, 'error');
        }
    }, [data, error, notify])

    return (
        <div>
            <span className="font-bold underline underline-offset-4 text-light-green ">Order Details</span>

            {
                orders.length > 0 ? (
                    <div>
                        {
                            orders.map((order, key) => (
                                <div key={order.id} className=" mt-4">
                                    <span className="font-bold underline">Item #{ key + 1}</span>
                                    <div className="my-1 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Items</span>
                                            <span className="ml-4">{order?.item}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Completion Status</span>
                                            <span className="ml-4">{order?.completionStatus}</span>
                                        </div>
                                    </div>
                                    <div className="my-4 ml-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Collection Date</span>
                                            <span className="ml-4">{new Date(order.collectionDate).toDateString()}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold">Description</span>
                                            <span className="ml-4">{order?.description}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                ) : (
                    <div className=" flex justify-center items-center h-28 ">No Active Order for this client...</div>
                )
            }

            {loading && <ScaleLoadingSpinner loading={loading} />}
        </div>
    )
}


OrderDetailsView.propTypes = {
    clientId: PropTypes.string.isRequired
}


export default OrderDetailsView;
