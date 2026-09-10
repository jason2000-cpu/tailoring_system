import PropTypes from "prop-types";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { useNavigate } from "react-router";

function StatCard({ icon, iconAlt, label, value, path, loading }) {
    const navigate = useNavigate();

    return (
        <div className="flex-1 min-w-[220px] bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
                <img className="h-10 w-10" src={icon} alt={iconAlt} />
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-2xl font-heading text-custom-black">
                        {loading ? "…" : value}
                    </span>
                    <span className="text-sm text-custom-gray">{label}</span>
                </div>
            </div>
            <button
                type="button"
                onClick={() => navigate(path)}
                className="flex w-full items-center justify-between rounded-b-xl border-t border-gray-100 px-5 py-2 text-sm text-green-600 hover:bg-green-50 transition-colors"
            >
                <span>View Details</span>
                <MdOutlineArrowRightAlt size={18} />
            </button>
        </div>
    );
}

StatCard.propTypes = {
    icon: PropTypes.string.isRequired,
    iconAlt: PropTypes.string,
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    path: PropTypes.string.isRequired,
    loading: PropTypes.bool,
};

export default StatCard;
