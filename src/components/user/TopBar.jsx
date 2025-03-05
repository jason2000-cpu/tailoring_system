import { useContext, useState } from "react";
import { useLocation } from "react-router";
import { Avatar } from "@mui/material";
import AppContext from "../../contexts/AppContext";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import ProfileImageSkeleton from "./UI/ProfileImageSkeleton";
import DrawerMenu from "./UI/DrawerMenu"


function TopBar() {
    const [ isDrawerOpen, setIsDrawerOpen ] = useState(false);
    const { user, isLoading } = useContext(AppContext);
    const { pathname } = useLocation();


    let currentPath = pathname?.replace("/", "");
    currentPath = currentPath.charAt(0).toUpperCase() + currentPath.slice(1);
    
    return (
        <div>
            <div className="flex justify-between items-center w-screen md:w-[87.8vw] px-2 md:px-8 py-1 shadow ">
                <div className="flex items-center space-x-6">
                        <HiOutlineMenuAlt3 size={29} className="md:hidden" onClick={()=> setIsDrawerOpen(!isDrawerOpen)} />
                        <span className="text-xl font-rubik">{ currentPath || "Dashboard" }</span>
                </div>
                {
                    isLoading ? <ProfileImageSkeleton />  : (
                        <div className="flex items-center justify-center space-x-1">
                            {
                                user?.profile_url ? 
                                    <Avatar src={user?.profile_url} sx={{ width: 30, height: 30 }} />  :
                                    <img className="w-10 h-10" src="/static/images/no-profile.png" alt="profile" />
                            }
                            <span className="font-semibold">{user?.Fname}</span>
                        </div>
                    )
                }
            </div>
            <DrawerMenu open={isDrawerOpen} setOpen={setIsDrawerOpen} />
        </div>
    )
}


export default TopBar;