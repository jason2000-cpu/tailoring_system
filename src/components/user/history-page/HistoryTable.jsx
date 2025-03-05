import PropTypes from 'prop-types';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';


function HistoryTable({ filteredRows, handleSelectionChange }) {

  const columns = [
    { field: 'id', headerName: 'ID', width: 80 },
    {
      field: 'customer',
      headerName: 'Customer',
      width: 400,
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
    { field: 'item', headerName: 'Item', width: 150 },
    {
      field: 'collectionDate',
      headerName: 'Collection Date',
      width: 200,
      renderCell: (params) => (
        <div>{params.row.collectionDate ? new Date(params.row.collectionDate).toDateString() : 'No Date'}</div>
      ),
    }
    ,
    {
      field: 'paidAmount',
      headerName: 'Total Amount Paid',
      width: 150,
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
  ];

    return (
        <Paper sx={{ height: 390, width: '100%', padding: 0, }}>

        {/* DataGrid Table */}
        <DataGrid
          rows={filteredRows}
          columns={columns}
          pageSize={2}
          rowsPerPageOptions={[5, 10]}
          checkboxSelection
          disableSelectionOnClick
          onRowSelectionModelChange={handleSelectionChange}
          sx={{ border: 0 }}
          // rowHeight={0}
        />
      </Paper>
    )
}

HistoryTable.propTypes = {
  filteredRows: PropTypes.array.isRequired,
  handleSelectionChange: PropTypes.func.isRequired,
  handleAddPayment: PropTypes.func.isRequired
}

export default HistoryTable;