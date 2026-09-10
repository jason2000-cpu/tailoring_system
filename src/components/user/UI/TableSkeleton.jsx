import { Box, Skeleton } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import PropTypes from "prop-types";

const columns = [
  { field: "id", headerName: "ID", width: 100 },
  {
    field: "Fname",
    headerName: "First Name",
    width: 200,
    renderCell: () => <Skeleton variant="text" height={30} width={150} />,
  },
  {
    field: "Sname",
    headerName: "Last Name",
    width: 200,
    renderCell: () => <Skeleton variant="text" height={30} width={150} />,
  },
  {
    field: "email",
    headerName: "Email",
    width: 250,
    renderCell: () => <Skeleton variant="text" height={30} width={180} />,
  },
  {
    field: "phone",
    headerName: "Phone",
    width: 200,
    renderCell: () => <Skeleton variant="text" height={30} width={150} />,
  },
  {
    field: "activeOrder",
    headerName: "Active Order",
    width: 130,
    renderCell: () => (
      <div className="flex justify-center items-center w-full">
        <Skeleton variant="circular" width={30} height={30} />
      </div>
    ),
  },
];

const TableSkeleton = ({ rowCount = 5 }) => {
  const skeletonRows = Array.from({ length: rowCount }, (_, index) => ({
    id: index + 1,
  }));

  return (
    <Box sx={{ height: "54vh", width: "100%" }}>
      <DataGrid
        rows={skeletonRows}
        columns={columns}
        disableRowSelectionOnClick
        checkboxSelection
        hideFooter
        autoHeight
        sx={{
          "& .MuiDataGrid-cell": { display: "flex", alignItems: "center" },
        }}
      />
    </Box>
  );
};

TableSkeleton.propTypes = {
  rowCount: PropTypes.number,
};

export default TableSkeleton;
