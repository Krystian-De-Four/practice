import "./Dashboard.css";
import { useUser } from "../../contexts/UserContext";
import { useState } from "react";
import axios from "axios";


export function BuyerDashboard() {
    const { user } = useUser();

    return (
        <>
            <h1>Hi {user.email.split("@")[0]}!</h1>
            Buyer Dashboard
        </>
    )
}


export function SellerDashboard() {
    const { user } = useUser();
    return (
        <>
            <h1>Hi {user.email.split("@")[0]}!</h1>

            <DashSection name="Add Product">
                <AddProductForm />
            </DashSection>

            <DashSection name="My Products">
                Todo
            </DashSection>
        </>
    )
}


function DashSection({ name, children }) {
    const [isOpen, setIsOpen] = useState(true)

    return (
        <section className="dash-section">
            <div className="dash-header">
                <h2>{name}</h2>
                <button onClick={() => setIsOpen(!isOpen)}>toggle visible</button>
            </div>
            {isOpen ? <div className="content">{children}</div> : null}
        </section>
    )
}

function AddProductForm() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState(0.0);

    const [error, setError] = useState("");

    const {user} = useUser();

    function handleSubmit(event) {
        event.preventDefault()

        setError("");

        const url = "http://127.0.0.1:8001/product/add_product";

        axios.post(url, {
            title,
            description,
            price,
            "seller_id": user.user_id

        });

        // axios call to server will go here
    }

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <label htmlFor="title">Title:</label>
            <input required id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <br />
            <label htmlFor="description">description:</label>
            <input required id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <br />
            <label htmlFor="price">price:</label>
            <input required type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} />
            <br />
            <button type="submit">Add product</button>
            {error ? <p>{error}</p> : null}

        </form>
    )
}