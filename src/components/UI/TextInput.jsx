import { forwardRef } from "react";
import PropTypes from "prop-types";

const TextInput = forwardRef(function TextInput({ label, error, className = "", ...rest }, ref) {
    return (
        <div className="space-y-1">
            {label && (
                <label htmlFor={rest.name} className="text-sm font-semibold text-custom-black">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={`w-full px-3 py-2 bg-gray-50 border rounded-lg outline-none transition-colors focus:ring-1 focus:ring-green-600 ${error ? "border-danger" : "border-gray-300 focus:border-green-600"} ${className}`}
                {...rest}
            />
            {error && <p className="text-sm text-danger">{error}</p>}
        </div>
    );
});

TextInput.propTypes = {
    label: PropTypes.string,
    error: PropTypes.string,
    className: PropTypes.string,
};

export default TextInput;
