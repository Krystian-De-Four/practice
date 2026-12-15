import { Route, Routes } from "react-router"
import Home from "./pages/Home/Home"
import Auth from "./pages/Auth/Auth"
import { BuyerDashboard, SellerDashboard } from "./pages/Dashboard/Dashboard"
import { useUser } from "./contexts/UserContext"

export default function Pages() {

    // temporary hardcoded account type

    return (
        <Routes>
            <Route index element={<Home />} /> 
            <Route path="/Auth" element={<Auth />} />
            <Route path="/Dashboard" element={<GetDashboard />} />
        </Routes>
    )
}

function GetDashboard() { 
    let {user} = useUser();

    return user.account_type == "buyer" ? <BuyerDashboard /> : <SellerDashboard />
}