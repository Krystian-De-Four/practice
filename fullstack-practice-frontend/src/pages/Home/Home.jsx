import "./Home.css"
import Product from "../../components/Product/Product"

export default function Home() {

    return (
        <>
            <section className="home-banner">
                <h2>Fake Banner</h2>
            </section>

            <section className="featured-section">
                <h2>Featured Section</h2>
                <p>We will load products from db here</p>

                <div className="featured-list">
                    <Product title="temp" description="temp" link="/" price="3.50" />
                    js will load more products here later
                </div>
            </section>
        </>
    )
}