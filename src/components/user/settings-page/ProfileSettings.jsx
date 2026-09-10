import { Avatar } from "@mui/material";
import EditProfileForm from "./EditProfileForm";
import { useContext } from "react";
import ProfileSkeleton from "./UI/ProfileSkeleton";
import AppContext from "../../../contexts/app/AppContext";


function ProfileSettings(){
    const { user, isLoading } = useContext(AppContext);
    
    return (
        <div className="space-y-4 md:space-y-0 md:flex flex-row md:space-x-4">
            {
                isLoading ? <ProfileSkeleton /> : (
                    <div className="md:basis-1/3">
                        <div className="space-y-4 flex flex-col justify-between h-full">
                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center items-center gap-1 h-44">
                                <Avatar src={user?.profile_url} sx={{ width: 56, height: 56 }} />
                                <span className="font-heading font-semibold text-custom-black">{`${user?.Fname} ${user?.Sname}`}</span>
                                <span className="text-sm text-custom-gray">{user?.email}</span>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                                <span className="font-heading font-bold text-custom-black">Profile Details</span>
                                <div className="flex flex-col mt-4 space-y-3 text-sm">
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">First Name:</span>
                                        <span>{user?.Fname}</span>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">Second Name:</span>
                                        <span>{user?.Sname}</span>
                                    </div>
                                    <div className="flex gap-8 md:grid grid-cols-2">
                                        <span className="text-custom-gray">Email:</span>
                                        <span>{user?.email}</span>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">Phone:</span>
                                        <span>{user?.phone || 'No Phone Number'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm md:basis-2/3 p-5">
                <span className="font-heading text-lg font-bold text-custom-black">Edit Profile</span>

                <div className="mt-4">
                    <EditProfileForm />
                </div>
            </div>
        </div>
    )
}

export default ProfileSettings;
