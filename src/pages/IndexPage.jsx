import { Outlet } from "react-router"
import ContextProvider from "../contexts/ContextProvider"

function ProtectedLayout() {
    return (
        <ContextProvider>
            <Outlet />
        </ContextProvider>
    )
}

export default ProtectedLayout