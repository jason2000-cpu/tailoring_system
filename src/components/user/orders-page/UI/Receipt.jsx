import PropTypes from "prop-types";
import React, { useContext } from "react";
import AppContext from "../../../../contexts/app/AppContext";

const Receipt = React.forwardRef(({ order }, ref) => {
  const { business } = useContext(AppContext);

  return (

    <div
      ref={ref}
      className="print:flex print:items-center print:justify-center print:h-screen print:m-0 
                  flex flex-col font-sans bg-white shadow-lg"
    >
      <div>
          <div className="flex justify-center space-x-2 my-4">
            <img src="/static/images/Vector.png" alt="LOGO" />
            <h2 className=" text-lg font-bold">{business?.name}</h2>
          </div>
          <p className=" text-sm">{business?.address}</p>
          <hr className="w-full my-2 border-gray-700" />
  
          <p className="text-sm flex justify-end my-10"><strong className="mx-2">Order No #:</strong> {order.id}</p>
          <div className="space-y-2 my-6">
            <div className="grid grid-cols-2 gap-4">
              <p className="text-sm"><strong>Customer:</strong> {order.client?.Fname} {order.client?.Sname}</p>
              <p className="text-sm"><strong>Phone:</strong> {order.client?.phone}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <p className="text-sm"><strong>Email:</strong> {order.client?.email || 'N/A'}</p>
              <p className="text-sm"><strong>Collection Date:</strong> {new Date(order.collectionDate).toDateString()}</p>
            </div>
          </div>
  
          <hr className="w-full my-2 border-gray-700" />
  
          <table className="w-full text-sm">
          <thead>
              <tr className="border-b-2 border-light-green">
              <th className="text-left ">Item</th>
              <th className="text-right">Price</th>
              </tr>
          </thead>
          <tbody>
              <tr>
              <td>{order.item}</td>
              <td className="text-right">{business?.currency} {order.payments?.totalAmount?.toFixed(2) || 0}</td>
              </tr>
          </tbody>
          </table>
  
          <hr className="w-full my-2 border-gray-700" />

          <div className="mt-8">
            <h3 className="text-right text-sm font-bold">Paid: {business?.currency} {order.payments?.paidAmount?.toFixed(2) || 0}</h3>
            <h3 className="text-right text-sm font-bold">
              Balance: {business?.currency} {(order.payments?.totalAmount - order.payments?.paidAmount)?.toFixed(2) || 0}
            </h3>
          </div>
  
          <hr className="w-full my-2 border-gray-700" />
  
          <p className="text-center text-sm">Thank you for your purchase!</p>

          <div className="text-[10px] flex justify-end   space-x-12 mt-10">
            <p >Designed and Developed By Jafric Technologies </p>
            <p>&copy; Copywright www.jafrictech.com</p>
          </div>
      </div>
    </div>
  )
});

Receipt.propTypes = {
  order: PropTypes.object.isRequired,
};

Receipt.displayName = "Receipt";

export default Receipt;
