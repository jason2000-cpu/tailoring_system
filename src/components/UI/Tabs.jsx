import PropTypes from "prop-types";

function Tabs({ tabs, active, onChange }) {
    return (
        <div className="flex items-center gap-1 border-b border-gray-100">
            {tabs.map((tab) => (
                <button
                    key={tab.value}
                    type="button"
                    onClick={() => onChange(tab.value)}
                    className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                        active === tab.value
                            ? "border-green-600 text-green-700"
                            : "border-transparent text-custom-gray hover:text-custom-black"
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}

Tabs.propTypes = {
    tabs: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
        })
    ).isRequired,
    active: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default Tabs;
