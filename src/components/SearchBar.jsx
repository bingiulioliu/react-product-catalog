import styles from "./ProductList.module.css";

function SearchBar() {
    return <>
        <form>
            <div>
                <input 
                type="search"
                placeholder="Inserisci il nome del prodotto"/>
                <select
                name="categoria">
                <option value="">Seleziona una categoria</option></select>
                <button className="btn btn-secondary" type="submit">Carca Prodotto</button>
            </div>
        </form>
    </>;
}
export default SearchBar;
