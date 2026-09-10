import PropTypes from "prop-types";

const variants = {
    success: "bg-green-50 text-green-700",
    danger: "bg-red-50 text-danger",
    warning: "bg-amber-50 text-warning",
    info: "bg-blue-50 text-info",
    neutral: "bg-gray-100 text-custom-gray",
};

function Badge({ label, variant = "neutral" }) {
    return (
        <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${variants[variant] ?? variants.neutral}`}>
            {label}
        </span>
    );
}

Badge.propTypes = {
    label: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(Object.keys(variants)),
};

export default Badge;
