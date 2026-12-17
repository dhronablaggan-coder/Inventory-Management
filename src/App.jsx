import Header from "./Components/header";
import ProductList from "./Components/ProductList";
import ProductForm from "./Components/ProductForm";
import { useContext } from "react";
import InventoryContext from "./InventoryContexts.jsx";

function App() {

    const { editProduct, loading, error } = useContext(InventoryContext);

    if (loading) {
        return <h2>Loading products...</h2>;
    }

    return (
        <div>
            <Header />
            <hr />

            {error && <p>{error}</p>}

            <ProductForm key={editProduct?.id || "new"} />

            <hr />

            <ProductList />
        </div>
    );
}

export default App;