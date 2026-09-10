import { useContext, useEffect, useState } from "react";
import AppContext from "../../../contexts/app/AppContext";
import { Avatar } from "@mui/material";
import ProfileSkeleton from "./UI/ProfileSkeleton";
import EditBusinessDetailsForm from "./EditBusinessDetailsForm";

function BusinessSettings() {
    const [ business, setBusiness ] = useState({})
    const { user, isLoading } = useContext(AppContext);
    
    useEffect(()=>{
        if(user){
            setBusiness(user.business)
        }
    }, [user])

    return (
        <div className="space-y-4 md:space-y-0 md:flex flex-row md:space-x-4">
            {
                isLoading ? <ProfileSkeleton /> : (
                    <div className="md:basis-1/3">
                        <div className="space-y-4 flex flex-col justify-between h-full">
                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center items-center gap-1 h-44">
                                <Avatar src={business?.logo} sx={{ width: 56, height: 56 }} />
                                <span className="font-heading font-semibold text-custom-black">{business?.name}</span>
                                <span className="text-sm text-custom-gray">{business?.email}</span>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                                <span className="font-heading font-bold text-custom-black">Business Details</span>
                                <div className="flex flex-col mt-4 space-y-3 text-sm">
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">Name:</span>
                                        <span>{business?.name}</span>
                                    </div>
                                    <div className="flex gap-8 md:grid grid-cols-2">
                                        <span className="text-custom-gray">Email:</span>
                                        <span>{business?.email}</span>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">Phone:</span>
                                        <span>{business?.phone || 'No Phone Number'}</span>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">Currency:</span>
                                        <span>{business?.currency}</span>
                                    </div>
                                    <div className="grid grid-cols-2">
                                        <span className="text-custom-gray">Address:</span>
                                        <span>{business?.address || 'No address on file'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm md:basis-2/3 p-5">
                <span className="font-heading text-lg font-bold text-custom-black">Edit Business</span>

                <div className="mt-4">
                    <EditBusinessDetailsForm  business={business}/>
                </div>
            </div>
        </div>
    )
}

export default BusinessSettings;
