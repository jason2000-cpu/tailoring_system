import PropTypes from "prop-types";
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

function ExpensesTable({ filteredRows, handleSelectionChange}) {

    const columns = [
        { field: 'id', headerName: 'ID', width: 50 },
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
            <Paper sx={{ height: 340, width: '100%', padding: 0, }}>
    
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

ExpensesTable.propTypes = {
  filteredRows: PropTypes.array.isRequired,
  handleSelectionChange: PropTypes.func.isRequired
}

export default ExpensesTable;