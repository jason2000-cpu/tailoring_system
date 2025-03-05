import { Button } from "@mui/material";
import PropTypes from "prop-types";


function EditDeleteAddBtns({ selectedRows, handlOpenConfirmDialog, handleDelete, handleAddOrder  }) {
    return (
        <div className="space-x-6">
            <Button
                variant="contained"
                color="error"
                disabled={selectedRows?.length === 0}
                onClick={handleDelete}
            >
            Delete
            </Button>
            <Button
                variant="contained"
                color="primary"
                disabled={selectedRows?.length !== 1}
                onClick={handlOpenConfirmDialog}
            >
            Mark Complete
            </Button>
            <Button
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