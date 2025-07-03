import React from "react";
import { useState } from "react";
const TabSwitch = () => {
    const tabs = ["Home", "Profile", "settings"];
    const [activeTab, setactiveTab] = useState("Home");
    const renderContent = () => {
        switch (activeTab) {
            case "Home":
                return <p>Welcome to the Home Page</p>
            case "Profile":
                return <p>Welcome to the Profile Page</p>
            case "settings":
                return <p>Welcome to the settings page</p>
        }
    }
    return (
        <div>
            <div>
                {tabs.map((tab) => (
                    <button onClick={() => setactiveTab(tab)}

                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div>
                {renderContent()}
            </div>
        </div>
    )

}
export default TabSwitch;

/*
User clicks the "Profile" tab button:

setActiveTab("Profile") is called.

This updates the state → React re-renders the component.

During the re-render:

renderContent() is called again inside the JSX:


<div>{renderContent()}</div>
Now activeTab is "Profile", so it returns:


<p>This is your Profile section.</p>
*/