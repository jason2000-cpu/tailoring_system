import PropTypes from "prop-types";
import ConfirmDialog from "../../../UI/ConfirmDialog";


function DeleteConfirmDialog({ handleDelete, confirmDialogOpen, setconfirmDialogOpen }) {
    return (
        <ConfirmDialog
            open={confirmDialogOpen}
            onClose={() => setconfirmDialogOpen(false)}
            title="Confirm Delete"
            onConfirm={handleDelete}
        >
            This will alter your financial records. Are you sure you want to delete?
        </ConfirmDialog>
    )
}

DeleteConfirmDialog.propTypes = {
    confirmDialogOpen: PropTypes.bool.isRequired,
    setconfirmDialogOpen: PropTypes.func.isRequired,
    handleDelete: PropTypes.func.isRequired,
}

export default DeleteConfirmDialog;
