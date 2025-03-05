import { Box, Skeleton } from '@mui/material';
import PropTypes from 'prop-types';

const columns = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'Fname', headerName: 'First Name', width: 200 },
    { field: 'Sname', headerName: 'Last Name', width: 200 },
    { field: 'email', headerName: 'Email', width: 250 },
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
  



  
  const TableSkeleton = ({ rowCount = 5 }) => {
    return (
      <Box sx={{ width: '100%', height: 390, border: '1px solid #e0e0e0', borderRadius: 1 }}>
        {/* Table Headers */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            height: 56,
            backgroundColor: '#f5f5f5',
            borderBottom: '1px solid #e0e0e0',
            padding: '0 16px',
          }}
        >
          {columns.map((col) => (
            <Box
              key={col.field}
              sx={{
                width: col.width || 'auto',
                flexShrink: 0,
                flexGrow: col.flex || 0,
                paddingLeft: 1,
              }}
            >
              {col.headerName}
            </Box>
          ))}
        </Box>
  
        {/* Skeleton Rows */}
        <Box>
          {[...Array(rowCount)].map((_, rowIndex) => (
            <Box
              key={rowIndex}
              sx={{
                display: 'flex',
                alignItems: 'center',
                height: 56,
                padding: '0 16px',
                borderBottom: rowIndex < rowCount - 1 ? '1px solid #e0e0e0' : 'none',
              }}
            >
              {columns.map((col) => (
                <Box
                  key={col.field}
                  sx={{
                    width: col.width || 'auto',
                    flexShrink: 0,
                    flexGrow: col.flex || 0,
                    paddingLeft: 1,
                  }}
                >
                  {col.field === 'phone' ? (
                    <Skeleton variant="text" width={120} />
                  ) : (
                    <Skeleton variant="text" width="80%" />
                  )}
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    );
  };
    

TableSkeleton.propTypes = {
    rowCount: PropTypes.number,
}

export default TableSkeleton;
