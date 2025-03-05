import { useNavigate } from 'react-router';
import { MdOutlineArrowRightAlt } from 'react-icons/md';
import PropTypes from 'prop-types';


function AdminStatsCards({ usersTotal }) {
    const navigate = useNavigate();

    return (
        <div className=" h-fit  md:w-64 border rounded">
            <div className="flex items-center space-x-10  md:space-x-0 justify-between  px-2 py-1">
                <div>
                    <img className="h-10 w-10" src={`/static/images/customers.png`} alt={"Customers"} />
                </div>
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-2xl font-raleway">{usersTotal}</span>
                    <span className="text-sm">Total Users</span>
                </div>
            </div>
            <div onClick={() => navigate("/admin")} className="flex cursor-pointer  mt-2 justify-between items-center py-1 px-1  border-t">
                <span>View Details</span>
                <MdOutlineArrowRightAlt size={20} />
            </div>
        </div>
    )
}

AdminStatsCards.propTypes = {
    usersTotal: PropTypes.string.isRequired
}

export default AdminStatsCards;