import { RiDashboardFill } from "react-icons/ri";
import { FaUsers } from "react-icons/fa6";
import { GiClothes } from "react-icons/gi";
import { IoCalendar } from "react-icons/io5";
import { IoSettings } from "react-icons/io5";
import { TbChartInfographic } from "react-icons/tb";
import { RiHistoryLine } from "react-icons/ri";



export const userSideBarItems = [
    {
        id: 1,
        name: "Dashboard",
        logo: RiDashboardFill,
        path: "/dashboard"
    },
    {
        id: 2,
        name: "Customers",
        logo: FaUsers,
        path: "/customers"
    },
    {
        id: 3,
        name: "Orders",
        logo: GiClothes,
        path: "/orders"
    },
    {
        id: 4,
        name: "Exp/Inc",
        logo: TbChartInfographic,
        path: "/exp-inc"
    },
    {
        id: 5,
        name: "History",
        logo: RiHistoryLine,
        path: "/history"
    },
    {
        id: 6,
        name: "Calender",
        logo: IoCalendar,
        path: "/calendar"
    },
    {
        id: 7,
        name: "Settings",
        logo: IoSettings,
        path: "/settings"
    }
]

export const adminSideBarItems = [
    {
        id: 1,
        name: "Dashboard",
        logo: RiDashboardFill,
        path: "/admin"
    },
    {
        id: 2,
        name: "Calender",
        logo: IoCalendar,
        path: "/calendar"
    },
    {
        id: 3,
        name: "Settings",
        logo: IoSettings,
        path: "/settings"
    }
]