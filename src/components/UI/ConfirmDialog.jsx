import PropTypes from "prop-types";
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from "@mui/material";

function ConfirmDialog({
    open, onClose, title, children,
    onConfirm, confirmLabel = "Confirm", cancelLabel = "Cancel",
    showConfirm = true, loading,
}) {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle className="font-heading font-semibold">{title}</DialogTitle>
            <DialogContent>
                <div className="text-sm text-custom-gray py-1">{children}</div>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose} color="secondary" variant="text">
                    {cancelLabel}
                </Button>
                {showConfirm && (
                    <Button onClick={onConfirm} variant="contained" color="primary" disabled={loading}>
                        {confirmLabel}
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}

ConfirmDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    title: PropTypes.string.isRequired,
    children: PropTypes.node,
    onConfirm: PropTypes.func,
    confirmLabel: PropTypes.string,
    cancelLabel: PropTypes.string,
    showConfirm: PropTypes.bool,
    loading: PropTypes.bool,
};

export default ConfirmDialog;
