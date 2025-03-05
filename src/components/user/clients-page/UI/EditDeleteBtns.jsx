import { Button } from "@mui/material";
import PropTypes from "prop-types";


function EditDeleteBtns({ selectedRows, handleView, handleDelete, handleEdit, handleAddClient  }) {
    return (
        <div className=" space-x-6">
            <Button
                variant="contained"
                color="secondary"
                disabled={selectedRows?.length !== 1}
                onClick={handleView}
            >
            View
            </Button>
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
                onClick={handleEdit}
            >
            Edit
            </Button>
            <Button
                variant="contained"
                color="secondary"
                onClick={handleAddClient}
            >
            Add Client
            </Button>
        </div>
    )
}

EditDeleteBtns.propTypes = {
    selectedRows: PropTypes.array.isRequired,
    handleDelete: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
    handleView: PropTypes.func.isRequired,
    handleAddClient: PropTypes.func.isRequired
}

export default EditDeleteBtns;