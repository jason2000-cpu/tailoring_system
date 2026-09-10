import { useContext, useState } from "react";
import { useLocation } from "react-router";
import { Avatar } from "@mui/material";
import AppContext from "../../contexts/app/AppContext";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import ProfileImageSkeleton from "./UI/ProfileImageSkeleton";
import DrawerMenu from "./UI/DrawerMenu"
import NotificationBell from "./UI/NotificationBell";


function TopBar() {
    const [ isDrawerOpen, setIsDrawerOpen ] = useState(false);
    const { user, isLoading } = useContext(AppContext);
    const { pathname } = useLocation();


    let currentPath = pathname?.replace("/", "");
    currentPath = currentPath.charAt(0).toUpperCase() + currentPath.slice(1);
    
    return (
        <div>
            <div className="flex justify-between items-center px-4 md:px-8 py-3 bg-white border-b border-gray-100">
                <div className="flex items-center space-x-4">
                        <HiOutlineMenuAlt3 size={26} className="md:hidden text-custom-gray" onClick={()=> setIsDrawerOpen(!isDrawerOpen)} />
                        <span className="text-lg font-heading font-semibold text-custom-black">{ currentPath || "Dashboard" }</span>
                </div>
                <div className="flex items-center space-x-2">
                    <NotificationBell />
                    {
                        isLoading ? <ProfileImageSkeleton />  : (
                            <div className="flex items-center justify-center space-x-2">
                                {
                                    user?.profile_url ?
                                        <Avatar src={user?.profile_url} sx={{ width: 32, height: 32 }} />  :
                                        <img className="w-8 h-8 rounded-full object-cover" src="/static/images/no-profile.png" alt="profile" />
                                }
                                <span className="text-sm font-semibold text-custom-black">{user?.Fname}</span>
                            </div>
                        )
                    }
                </div>
            </div>
            <DrawerMenu open={isDrawerOpen} setOpen={setIsDrawerOpen} />
        </div>
    )
}


export default TopBar;
