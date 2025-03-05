import { useState } from "react";
import ProfileSettings from "../components/user/settings-page/ProfileSettings";
import BusinessSettings from "../components/user/settings-page/BusinessSettings";
import Layout from "../components/Layout";
import { userSideBarItems } from "../utils/sideBarItems";

function SettingsPage(){
    const [ activeTab, setActiveTab ] = useState('profile');
    return (
        <Layout sideBarItems={userSideBarItems}>
            <div >
                <div className="grid grid-cols-2 my-2 mx-1 gap-1">
                        <div 
                            className={`${activeTab === 'profile' && 'border-b-2  border-b-light-green text-light-green'} font-extrabold font-DMsans w-full text-center cursor-pointer`}
                            onClick={()=> setActiveTab('profile')}
                            >Profile</div>
                        <div 
                            className={`${activeTab === 'business' && 'border-b-2 border-b-light-green text-light-green'} font-bold font-DMsans w-full text-center cursor-pointer`}
                            onClick={()=> setActiveTab('business')}
                            >Business</div>
                </div>
                <div className="mt-10">
                    {
                        activeTab === 'profile' ? <ProfileSettings /> : <BusinessSettings />
                    }
                </div>
            </div>
        </Layout>
    )
}

export default SettingsPage;