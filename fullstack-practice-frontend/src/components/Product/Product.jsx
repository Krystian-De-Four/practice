import "./Product.css";
import { NavLink } from "react-router";

export default function Product({ title, description, price, link, img = "https://placehold.co/200" }) {


    return (
        <div className="product-card">
            <div className="product-top">

                <span className="title">
                    {title}
                </span>
                <span className="price">
                    £{price}
                </span>
            </div>
            <img src={img} alt="product image" />
            <p className="description">{description}</p>
            <NavLink to={link}>See More</NavLink>


        </div>
    )
}