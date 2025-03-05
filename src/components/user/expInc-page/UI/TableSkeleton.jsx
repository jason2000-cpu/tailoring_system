import { Box, Skeleton } from '@mui/material';
import PropTypes from 'prop-types';

const columns = [
    { field: 'id', headerName: 'ID', width: 50 },
    {
      field: 'category',
      headerName: 'Category',
      width: 200,
    },
    { field: 'description', headerName: 'Description', width: 300 },
    {
      field: 'date',
      headerName: 'Date',
      width: 150,
      renderCell: (params) => (
        <div>{params.row.collectionDate ? new Date(params.row.collectionDate).toDateString() : 'No Date'}</div>
      ),
    }
    ,
    {
      field: 'amount',
      headerName: 'Amount',
      width: 120,
      type: 'number',
    },
  ];
  
  
  const TableSkeleton = ({ rowCount = 5 }) => {
    return (
      <Box sx={{ width: '100%', height: 330, border: '1px solid #e0e0e0', borderRadius: 1 }}>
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
                   <Skeleton variant="text" width="80%" />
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
