import PropTypes from "prop-types";
import { DataGrid } from '@mui/x-data-grid';

function ExpensesTable({ filteredRows, handleSelectionChange}) {

    const columns = [
        {
          field: 'category',
          headerName: 'Category',
          width: 200,
        },
        { field: 'description', headerName: 'Description', width: 300 },
        {
          field: 'createdAt',
          headerName: 'Created At',
          width: 250,
          renderCell: (params) => (
            <div>{params.row.createdAt ? new Date(params.row.createdAt).toDateString() : 'No Date'}</div>
          ),
        }
        ,
        {
          field: 'amount',
          headerName: 'Amount',
          width: 200,
          type: 'number',
        }
      ];
    
        return (
            <div style={{ height: 340, width: '100%' }}>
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
          </div>
        )
}

ExpensesTable.propTypes = {
  filteredRows: PropTypes.array.isRequired,
  handleSelectionChange: PropTypes.func.isRequired
}

export default ExpensesTable;
