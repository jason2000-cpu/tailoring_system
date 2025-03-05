import PropTypes from "prop-types";
import { useState } from "react";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { useNavigate } from "react-router";


function Card({ stat }) {
    const navigate = useNavigate();
    const [ val, setVal ] = useState('200')

    if (stat) {
        console.log(stat)
    }

    return (
        <div className=" h-fit  md:w-64 border rounded">
            <div className="flex items-center space-x-10  md:space-x-0 justify-between  px-2 py-1">
                <div>
                    <img className="h-10 w-10" src={`/static/images/${stat.img}`} alt={stat.name} />
                </div>
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-2xl font-raleway">{val}</span>
                    <span className="text-sm">{stat.name}</span>
                </div>
            </div>
            <div onClick={() => navigate(`${stat.path}`)} className="flex cursor-pointer  mt-2 justify-between items-center py-1 px-1  border-t">
                <span>View Details</span>
                <MdOutlineArrowRightAlt size={20} />
            </div>
        </div>
    )
}


Card.propTypes = {
    stat: PropTypes.shape({
        name: PropTypes.string.isRequired,
        img: PropTypes.string.isRequired,
        path: PropTypes.string.isRequired,
        stat: PropTypes.string.isRequired
    })
}
export default Card;