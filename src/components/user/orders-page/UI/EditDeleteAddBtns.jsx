import { Button } from "@mui/material";
import PropTypes from "prop-types";


function EditDeleteAddBtns({ selectedRows, handlOpenConfirmDialog, handleDelete, handleAddOrder  }) {
    return (
        <div className="space-x-3 md:space-x-6 flex justify-center items-center">
            <Button
                sx={{ fontSize: { xs: 12, sm: 16 }, }}
                variant="contained"
                color="error"
                disabled={selectedRows?.length === 0}
                onClick={handleDelete}
            >
            Delete
            </Button>
            <Button
                sx={{ fontSize: { xs: 12, sm: 16 }, }}
                variant="contained"
                color="primary"
                disabled={selectedRows?.length !== 1}
                onClick={handlOpenConfirmDialog}
            >
            Mark Complete
            </Button>
            <Button
                sx={{ fontSize: { xs: 12, sm: 16 }, }}
                variant="contained"
                color="secondary"
                onClick={handleAddOrder}
            >
            Add Order
            </Button>
        </div>
    )
}

EditDeleteAddBtns.propTypes = {
    selectedRows: PropTypes.array.isRequired,
    handleDelete: PropTypes.func.isRequired,
    handleAddOrder: PropTypes.func.isRequired,
    handlOpenConfirmDialog: PropTypes.func.isRequired
}

export default EditDeleteAddBtns;