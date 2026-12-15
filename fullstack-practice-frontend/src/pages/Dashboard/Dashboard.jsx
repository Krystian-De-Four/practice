import "./Dashboard.css";
import { useUser } from "../../contexts/UserContext";


export function BuyerDashboard() {

    const { user } = useUser();

    return (
        <>
            <h1> Hi, {user?.email.split("@")[0]}!</h1>
            Buyer Dashboard!!!
        </>
    )
}


export function SellerDashboard() {
    const { user } = useUser();
    return (
        <>
            <h1> Hi, {user?.email.split("@")[0]}!</h1>
            Seller Dashboard!!!
        </>
    )
}