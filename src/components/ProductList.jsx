import ProductCard from "./ProductCard";
import styles from "./ProductList.module.css";


function ProductList() {
    return <>
        <div className="container">
            <div className="row">
                <ProductCard/>
            </div>
        </div>

    </>;
}
export default ProductList;
