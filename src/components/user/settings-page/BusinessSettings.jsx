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
        <div className="space-y-10  md:space-y-0 md:flex flex-row md:space-x-10 mx-4">
            {
                isLoading ? <ProfileSkeleton /> : (
                    <div className="basis-1/3">
                        <div className="space-y-4 md:space-y-0 flex flex-col justify-between h-full">
                            <div className="border-t border-custom-white rounded shadow-lg flex flex-col border justify-center  items-center h-44">
                                <div>
                                    <Avatar src={business?.logo} sx={{ width: 50, height: 50 }} />
                                </div>
                                <span className="">{business?.name}</span>
                                <span className="text-sm">{business?.email}</span>
                            </div>
                            <div className="border-t border-custom-white rounded shadow-lg p-4">
                                <span className="font-bold ">Business Details</span>
                                <div className="flex flex-col mt-4 space-y-4">
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">Name:</span>
                                        <span>{business?.name}</span>
                                    </div>
                                    <div className="flex gap-8 md:grid grid-cols-2">
                                        <span className="font-light">Email: </span>
                                        <span>{business?.email}</span>
                                    </div>
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">Phone: </span>
                                        <span>{business?.phone || 'No Phone Number'}</span>
                                    </div>
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">Currency: </span>
                                        <span>{business?.currency}</span>
                                    </div>
                                    <div className="grid grid-cols-2 ">
                                        <span className="font-light">Address: </span>
                                        <span>{business?.address || 'Nairobi, kenya'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            <div className="border-t border-custom-white rounded shadow-lg basis-2/3 p-4">
                <span className="text-xl font-bold">Edit Business</span>

                <div className="">
                    <EditBusinessDetailsForm  business={business}/>
                </div>
            </div>
        </div>
    )
}

export default BusinessSettings;
