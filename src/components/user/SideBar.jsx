import React, { useContext } from "react";
import PropTypes from "prop-types";
import { BiLogOutCircle } from "react-icons/bi";
import { useApolloClient, useMutation } from "@apollo/client";
import { LOGOUT_MUTATION } from "../../mutations/auth";
import { NavLink, useNavigate } from "react-router";
import AppContext from "../../contexts/app/AppContext";


function SideBar({ sideBarItems }) {
    const [ userLogout ] = useMutation(LOGOUT_MUTATION);
    const navigate = useNavigate();
    const client = useApolloClient();
    const { setUser } = useContext(AppContext);
    const { logo, businessName } = useContext(AppContext);

    const handleLogout = async () => {
        try {
            const response = await userLogout();
            const { status, message } = response.data.userLogout;
            console.log(status, message);
            if (status === 'Success') {
                setUser(null)
                client.clearStore();
                client.resetStore()
                navigate("/")
            }
        } catch(error) {
            console.log(error)
        }
    }

    return (
        <div className="hidden md:flex flex-col justify-between bg-green-600 h-[100vh] w-56 p-4 pt-6 shrink-0">
            <div className="space-y-10">
                <div className="flex items-center space-x-2 px-2">
                    <img className="h-8 w-8 object-contain" src={logo} alt="LOGO" />
                    <span className="font-heading font-semibold text-white truncate">{businessName?.split(" ")[0]}</span>
                </div>
                <div className="space-y-1">
                    {
                        sideBarItems.map((item) => (
                            <NavLink
                                to={item.path} key={item.id}
                                className={({ isActive }) =>
                                    `${isActive ? "bg-white text-green-700" : "text-green-50 hover:bg-white/10"} flex items-center cursor-pointer py-2 px-3 rounded-lg space-x-3 transition-colors`
                                }
                                >
                                    {React.createElement(item.logo, { size: 20, className: "shrink-0"})}
                                    <span className="text-sm font-semibold font-heading">{item.name}</span>
                            </NavLink>
                        ))
                    }

                </div>
            </div>
            <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-center space-x-2 py-2 px-3 rounded-lg text-green-50 hover:bg-white/10 transition-colors cursor-pointer"
            >
                <BiLogOutCircle size={20} />
                <span className="text-sm font-semibold">Logout</span>
            </button>
        </div>
    )
}

SideBar.propTypes = {
    sideBarItems: PropTypes.array.isRequired
}


export default SideBar;
