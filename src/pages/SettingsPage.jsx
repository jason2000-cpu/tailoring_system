import { useState } from "react";
import ProfileSettings from "../components/user/settings-page/ProfileSettings";
import BusinessSettings from "../components/user/settings-page/BusinessSettings";
import UserLayout from "../components/user/userLayout";
import Tabs from "../components/UI/Tabs";

const tabs = [
    { value: "profile", label: "Profile" },
    { value: "business", label: "Business" },
];

function SettingsPage(){
    const [ activeTab, setActiveTab ] = useState('profile');
    return (
        <UserLayout>
            <div className="p-4 md:p-6 space-y-6">
                <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
                <div>
                    {
                        activeTab === 'profile' ? <ProfileSettings /> : <BusinessSettings />
                    }
                </div>
            </div>
        </UserLayout>
    )
}

export default SettingsPage;
