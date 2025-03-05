import { Button } from "@mui/material";
import PropTypes from "prop-types";


function DeleteAddEditBtns({ selectedRows, setconfirmDialogOpen, handleAddPayment, handleEdit  }) {
    return (
        <div className=" space-x-6">
            <Button
                variant="contained"
                color="error"
                disabled={selectedRows?.length === 0}
                onClick={() => setconfirmDialogOpen(true)}
            >
            Delete
            </Button>
            <Button
                variant="contained"
                color="primary"
                disabled={selectedRows?.length !== 1}
                onClick={handleEdit}
            >
            Edit
            </Button>
            <Button
                variant="contained"
                color="secondary"
                onClick={handleAddPayment}
            >
            Add Expenses
            </Button>
        </div>
    )
}

DeleteAddEditBtns.propTypes = {
    selectedRows: PropTypes.array.isRequired,
    setconfirmDialogOpen: PropTypes.func.isRequired,
    handleAddPayment: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
    type: PropTypes.string.isRequired,
}

export default DeleteAddEditBtns;