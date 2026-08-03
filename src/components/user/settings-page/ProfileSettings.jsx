import { Avatar } from "@mui/material";
import EditProfileForm from "./EditProfileForm";
import { useContext } from "react";
import ProfileSkeleton from "./UI/ProfileSkeleton";
import AppContext from "../../../contexts/app/AppContext";


function ProfileSettings(){
    const { user, isLoading } = useContext(AppContext);
    
    return (
        <div className="space-y-10  md:space-y-0 md:flex flex-row md:space-x-10 mx-4">
            {
                isLoading ? <ProfileSkeleton /> : (
                    <div className="basis-1/3">
                        <div className="space-y-4 md:space-y-0 flex flex-col justify-between h-full">
                            <div className="border-t border-custom-white rounded shadow-lg flex flex-col border justify-center  items-center h-44">
                                <div>
                                    <Avatar src={user?.profile_url} sx={{ width: 50, height: 50 }} />
                                </div>
                                <span className="">{`${user?.Fname} ${user?.Sname}`}</span>
                                <span className="text-sm">{user?.email}</span>
                            </div>
                            <div className="border-t border-custom-white rounded shadow-lg p-4">
                                <span className="font-bold ">Profile Details</span>
                                <div className="flex flex-col mt-4 space-y-4">
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">First Name:</span>
                                        <span>{user?.Fname}</span>
                                    </div>
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">Second Name:</span>
                                        <span>{user?.Sname}</span>
                                    </div>
                                    <div className="flex gap-8 md:grid grid-cols-2 ">
                                        <span className="font-light">Email: </span>
                                        <span className="">{user?.email}</span>
                                    </div>
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">Phone: </span>
                                        <span>{user?.phone || 'No Phone Number'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            <div className="border-t border-custom-white rounded shadow-lg basis-2/3 p-4">
                <span className="text-xl font-bold">Edit Profile</span>

                <div className="">
                    <EditProfileForm />
                </div>
            </div>
        </div>
    )
}

export default ProfileSettings;
