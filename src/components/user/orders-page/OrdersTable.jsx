import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { DataGrid } from '@mui/x-data-grid';
import { Button } from "@mui/material";
import { useReactToPrint } from 'react-to-print';
import Receipt from './UI/Receipt';


function OrdersTable({ filteredRows, handleSelectionChange, handleAddPayment }) {
  const [ selectedOrder, setSelectedOrder ] = useState(null);
  const receiptRef = useRef(null);

  const handlPrint = useReactToPrint({
    documentTitle: "Receipt"
  });

  const reactToPrintContent = () => {
    return receiptRef.current
  }

  const handleGenerateReceipt = (order) => {
    setSelectedOrder(order);
    setTimeout(() => handlPrint(reactToPrintContent), 500);
  }

  const columns = [
    {
      field: 'customer',
      headerName: 'Customer',
      width: 300,
      renderCell: (params) => (
        <div className="h-full">
          <div className="flex flex-col h-full -space-y-3">
            <span className='text-sm font-DMsans font-medium'>
              {params.row.client?.Fname || 'N/A'} {params.row.client?.Sname || 'N/A'}
            </span>
            <div className='space-x-3'>
              <span className='text-xs'>{params.row.client?.phone || 'No phone available'}</span>
              <span className='text-xs'>{params.row.client?.email || 'No email available'}</span>
            </div>
          </div>
        </div>
      ),
    },
    { field: 'item', headerName: 'Item', width: 120 },
    {
      field: 'collectionDate',
      headerName: 'Collection Date',
      width: 150,
      renderCell: (params) => (
        <div>{params.row.collectionDate ? new Date(params.row.collectionDate).toDateString() : 'No Date'}</div>
      ),
    }
    ,
    {
      field: 'paidAmount',
      headerName: 'Amount Paid',
      width: 120,
      type: 'number',
      renderCell: (params) => {
        const payment = params.row.payments;
        return (
          <div className="">
            {  payment?.paidAmount || 0 }
          </div>
        ) 
      },
    },
    {
      field: 'balance',
      headerName: 'balance',
      width: 120,
      type: 'number',
      renderCell: (params) => {
        const payment = params.row.payments;
        const balance = payment?.totalAmount - payment?.paidAmount;
        return (
          <div className="">
            { balance || 0 }
          </div>
        ) 
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <div className='space-x-2'>
          <Button
            variant='outlined'
            sx={{ paddingX: 1, paddingY: 0, fontSize: "12px"}}
            onClick={(e) => {
              e.stopPropagation();
              handleAddPayment(params.row)
            }}
          >
            Add Payment
          </Button>
          <Button
            variant='outlined'
            sx={{ paddingX: 1, paddingY: 0, fontSize: "12px"}}
            onClick={(e) => {
              e.stopPropagation();
              handleGenerateReceipt(params.row)
            }}
          >
            Receipt
          </Button>
        </div>
      ),
    },
  ];

    return (
        <div className="w-full md:h-[54vh]">
        <DataGrid
          rows={filteredRows}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          pageSizeOptions={[10, 25, 50]}
          checkboxSelection
          disableRowSelectionOnClick
          onRowSelectionModelChange={handleSelectionChange}
          sx={{ border: 0 }}
        />

        <div className='hidden'>
          { selectedOrder && <Receipt ref={receiptRef} order={selectedOrder} /> }
        </div>
      </div>
    )
}

OrdersTable.propTypes = {
  filteredRows: PropTypes.array.isRequired,
  handleSelectionChange: PropTypes.func.isRequired,
  handleAddPayment: PropTypes.func.isRequired
}

export default OrdersTable;
