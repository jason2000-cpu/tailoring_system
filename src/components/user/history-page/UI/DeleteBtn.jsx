import { Button } from "@mui/material";
import PropTypes from "prop-types";


function DeleteBtn({ selectedRows, handleDelete }) {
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
        </div>
    )
}

DeleteBtn.propTypes = {
    selectedRows: PropTypes.array.isRequired,
    handleDelete: PropTypes.func.isRequired,
    handleAddOrder: PropTypes.func.isRequired,
    handlMarkComplete: PropTypes.func.isRequired
}

export default DeleteBtn;