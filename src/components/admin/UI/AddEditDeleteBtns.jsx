import PropTypes from "prop-types";
import { Button } from "@mui/material";


function AddEditDeleteBtns({ selectedRows, handleDelete, handleEdit, handleAddUser  }) {
    return (
        <div className=" space-x-6">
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
                onClick={handleAddUser}
            >
            Add User
            </Button>
        </div>
    )
}

AddEditDeleteBtns.propTypes = {
    selectedRows: PropTypes.array.isRequired,
    handleDelete: PropTypes.func.isRequired,
    handleEdit: PropTypes.func.isRequired,
    handleAddUser: PropTypes.func.isRequired
}

export default AddEditDeleteBtns;