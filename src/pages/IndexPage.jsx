import { Outlet } from "react-router"
import ContextProvider from "../contexts/app/ContextProvider"

function ProtectedLayout() {
    return (
        <ContextProvider>
            <Outlet />
        </ContextProvider>
    )
}

export default ProtectedLayout
