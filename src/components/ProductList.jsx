import { useState } from "react";
import ProductCard from "./ProductCard";
import styles from "./ProductList.module.css";




function ProductList({products}) {

    if (!products) {
        return <p>Caricamento...</p>;
    }

    return <>
        <div className="container">
            <div className="row">
                {products.map(product =>(
                    <ProductCard
                        key={product.id}
                        title={product.title}
                        price={product.price}
                        category={product.category}
                        image={product.image}
                    />
                ))}
            </div>
        </div>

    </>;
}
export default ProductList;
