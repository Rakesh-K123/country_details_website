import { Outlet } from "react-router-dom"

import { Header } from "../UI/Header"
import { Footers } from "../UI/Footers"

export const AppLayout = () => {
    return (
        <>
        <Header />
        <Outlet />
        <Footers />
        </>
    )
}