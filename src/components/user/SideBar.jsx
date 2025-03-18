import React, { useContext } from "react";
import PropTypes from "prop-types";
import { BiLogOutCircle } from "react-icons/bi";
import { useApolloClient, useMutation } from "@apollo/client";
import { LOGOUT_MUTATION } from "../../mutations/authMutations";
import { NavLink, useNavigate } from "react-router";
import AppContext from "../../contexts/AppContext";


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
        <div className="hidden md:flex   flex-col justify-between border-r-2 border-r-custom-white shadow h-[100vh] w-44 p-4 pt-6">
            <div className="space-y-16">
                <div className="flex items-center space-x-1">
                    <img className="text-custom-white" src={logo} alt="LOGO" />
                    <span className="font-rubik">{businessName?.split(" ")[0]}</span>
                </div>
                <div className="space-y-6">
                    {
                        sideBarItems.map((item) => (
                            <NavLink 
                                to={item.path} key={item.id}
                                className={({ isActive }) =>
                                    `${isActive ? "text-[blue]" : ""} flex items-center cursor-pointer py-1 px-1 border rounded space-x-2`
                                } 
                                >
                                    {React.createElement(item.logo, { size: 24, className: "dark:text-custom-gray text-light-green"})}
                                    <span className="tex-md font-semibold font-raleway">{item.name}</span>
                            </NavLink>
                        ))
                    }

                </div>
            </div>
            <div onClick={handleLogout} className="flex items-center justify-center space-x-2 cursor-pointer">
                <BiLogOutCircle size={24} className="text-light-green" />
                <span className="font-semibold">Logout</span>
            </div>
        </div>
    )
}

SideBar.propTypes = {
    sideBarItems: PropTypes.array.isRequired
}


export default SideBar;