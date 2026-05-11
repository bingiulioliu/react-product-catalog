import { useState } from "react";
import { useEffect } from "react";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";

const API_URL = 'https://fakestoreapi.com/products';

function App() {

  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState({
    search: '',
    category: ''
  });
  
  // Carico i dati all'avvio
  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => setProducts(data));
  }, []);

  const handleChange = (event) => {
    const target = event.target;
    const tagType = target.type;    // "text", "checkbox", ecc.
    const name = target.name;
    const value = target.value;   // per text/textarea/select/radio
    const checked = target.checked; // per checkbox (true/false)

    // Scegliamo il valore corretto in base al tipo di input
    const valueToUpdate = tagType === "checkbox" ? checked : value;

    setFilter({ ...products, [name]: valueToUpdate });
  };

  const filteredProducts = products.filter((product)=>{
    const selProd = product.title.toLowercase().includes(filter.search.toLocaleLowerCase());

    const selCat = 
  })


  return <>
    <h1> Product Catalog</h1>
    <SearchBar filter={filter} onSearchChange={handleChange} />
    <ProductList products={products}/>
  </>;
}
export default App;
