import ProductCard from "./ProductCard";
import styles from "./ProductList.module.css";

const API_URL = 'https://fakestoreapi.com/products';


function ProductList() {

    const [productList, setProductList] = useState({});

    const handleChange = (event) => {
        // Recupero il necessario dal target
        const { name, value, type, checked } = event.target;

        // Terna per decidere cosa salvare
        // Se è un checkbox checked, altrimenti value
        const valueToUpdate = (type === 'checkbox' ? checked : value);

        // Two way data binding
        const newDataForm = {
            ...formData,            // Copio i valori con spread
            [name]: valueToUpdate   // aggiorno la chiave
        };

        setFormData(productList)
    };

    return <>
        <div className="container">
            <div className="row">
                <ProductCard/>
            </div>
        </div>

    </>;
}
export default ProductList;
