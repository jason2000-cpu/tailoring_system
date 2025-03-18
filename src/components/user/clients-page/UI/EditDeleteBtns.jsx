import { Button } from "@mui/material";
import PropTypes from "prop-types";


function EditDeleteBtns({ selectedRows, handleView, handleDelete, handleEdit, handleAddClient  }) {
    return (
        <div className=" space-x-3 flex justify-center items-center">
            <Button
                sx={{ fontSize: { xs: 12, sm: 16 }, }}
                variant="contained"
                color="secondary"
                disabled={selectedRows?.length !== 1}
                onClick={handleView}
            >
            View
            </Button>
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
                onClick={handleEdit}
            >
            Edit
            </Button>
            <Button
                sx={{ fontSize: { xs: 12, sm: 16 }, }}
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