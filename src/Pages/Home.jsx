import ProductList from "../components/ProductList";

export default function Home(){


    return(
        <div className="Page">
            <div className="home-hero">
                <h1 className="home-title">
                    Welcome to Dripzone
                </h1>
                <p className="home-subtitle">
                    Take your style to the next level without Breaking the bank
                </p>
            </div>
           <ProductList />
        
        </div>
    )
}
