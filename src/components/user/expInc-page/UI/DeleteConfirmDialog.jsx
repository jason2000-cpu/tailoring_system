import PropTypes from "prop-types";
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from "@mui/material";


function DeleteConfirmDialog({handleDelete,  confirmDialogOpen, setconfirmDialogOpen }) {

    return (
        <Dialog open={confirmDialogOpen} onClose={()=> setconfirmDialogOpen(false)} >
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
                This Will Alter Your Financial Records. Are You Sure You Want to Delete?
            </DialogContent>
            <DialogActions>
                <Button 
                    sx={{ paddingX: 1, paddingY: 0}} 
                    onClick={()=> setconfirmDialogOpen(false)} 
                    color="secondary"
                    >
                    Cancel
                </Button>
                <Button 
                    onClick={handleDelete} 
                    sx={{ paddingX: 1, paddingY: 0}} 
                    variant="outlined" 
                    color="primary"
                    >
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>
    )
}

DeleteConfirmDialog.propTypes = {
    confirmDialogOpen: PropTypes.bool.isRequired,
    setconfirmDialogOpen: PropTypes.func.isRequired,
    handleDelete: PropTypes.func.isRequired,
    
}

export default DeleteConfirmDialog;