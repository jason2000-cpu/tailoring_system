import PropTypes from "prop-types";
import { Button } from "@mui/material";

function ActionButtonRow({
    onDelete, deleteDisabled, deleteLabel = "Delete",
    middleActions = [],
    onAdd, addLabel,
}) {
    return (
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <Button variant="contained" color="error" size="small" disabled={deleteDisabled} onClick={onDelete}>
                {deleteLabel}
            </Button>
            {middleActions.map((action) => (
                <Button
                    key={action.label}
                    variant="contained"
                    color={action.color ?? "primary"}
                    size="small"
                    disabled={action.disabled}
                    onClick={action.onClick}
                >
                    {action.label}
                </Button>
            ))}
            <Button variant="contained" color="secondary" size="small" onClick={onAdd}>
                {addLabel}
            </Button>
        </div>
    );
}

ActionButtonRow.propTypes = {
    onDelete: PropTypes.func.isRequired,
    deleteDisabled: PropTypes.bool,
    deleteLabel: PropTypes.string,
    middleActions: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            onClick: PropTypes.func.isRequired,
            disabled: PropTypes.bool,
            color: PropTypes.string,
        })
    ),
    onAdd: PropTypes.func.isRequired,
    addLabel: PropTypes.string.isRequired,
};

export default ActionButtonRow;
