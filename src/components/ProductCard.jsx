import styles from "./ProductList.module.css";

function ProductCard() {
    return <>
        <div class="card h-100 shadow-sm col-3">
            <img src="https://picsum.photos/200/300" className="card-img-top" style={{ objectFit: 'cover', height: '200px' }}/>
            <div class="card-body d-flex d-column">
                <h5 className="card-title">Product title</h5>
                <p className="card-text">Price</p>
                <p className="card-text">Category</p>
            </div>
        </div>
    </>;
}
export default ProductCard;
