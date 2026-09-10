import { DataGrid } from '@mui/x-data-grid';
import PropTypes from 'prop-types';
import Badge from '../../UI/Badge';


function ClientsTable({ filteredRows, handleSelectionChange}) {

  const columns = [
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
      renderCell: (params) => (
        <div className='flex justify-center h-full items-center'>
          <Badge label={params.value ? 'Yes' : 'No'} variant={params.value ? 'warning' : 'neutral'} />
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
      />
    </div>
  );
}

ClientsTable.propTypes = {
  filteredRows: PropTypes.array.isRequired,
  handleSelectionChange: PropTypes.func.isRequired
}

export default ClientsTable;
