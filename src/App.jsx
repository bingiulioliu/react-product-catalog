import { useState } from "react";
import { useEffect } from "react";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";

const API_URL = 'https://fakestoreapi.com/products';

function App() {

  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('');

  // Carico i dati all'avvio
  useEffect(() =>{
    fetch(API_URL)
      .then(response=>response.json())
      .then(data => setProducts(data));
  }, []);

  return <>
    <h1> Product Catalog</h1>
    <SearchBar />
    <ProductList />
  </>;
}
export default App;
