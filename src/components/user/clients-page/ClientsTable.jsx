import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import PropTypes from 'prop-types';


function ClientsTable({ filteredRows, handleSelectionChange}) {

  const columns = [
    { field: 'id',    headerName: 'ID', width: 100 },
    { field: 'Fname', headerName: 'First Name', width: 200 },
    { field: 'Sname', headerName: 'Last Name', width: 200 },
    { 
      field: 'email', headerName: 'Email', width: 250,
      renderCell: (params) => <div>{ params.row.email || 'No Email' } </div>
     },
    { field: 'phone', headerName: 'Phone', width: 200 },
    {
      field: 'activeOrder',
      headerName: 'Active Order',
      width: 130,
      renderCell: (params) =>
        params.value ? (
          <div className='flex justify-center  h-full items-center'>
            <div className="rounded-full h-6 flex justify-center items-center py-1 px-2  bg-[#e53835] text-custom-white">Yes</div>
          </div>
        ) : (
          <div className='flex justify-center h-full items-center'>
            <div className="rounded-full h-6 flex justify-center items-center py-1 px-2 bg-[gray] text-custom-white">No</div>
          </div>
        ),
    },
  ];

  return (
    <Paper className={`md:w-full overflow-x-auto md:h-[54vh]`} >

      <div className='w-full'>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          pageSize={2}
          rowsPerPageOptions={[5, 10]}
          checkboxSelection
          disableSelectionOnClick
          onRowSelectionModelChange={handleSelectionChange}
          // sx={{ border: 0 }}
        />
      </div>

    </Paper>
  );
}

ClientsTable.propTypes = {
  filteredRows: PropTypes.array.isRequired,
  handleSelectionChange: PropTypes.func.isRequired
}

export default ClientsTable;
