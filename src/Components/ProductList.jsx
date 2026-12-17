
import Items from "./Items";
import InventoryContext from "../InventoryContexts";
import { useContext } from "react";

function ProductList() {

    const {
        Products,
        deleteProduct,
        changeQuantity,
        startEdit,
        loading
    } = useContext(InventoryContext);

    if (loading) {
        return <h2>Loading products...</h2>;
    }

    return (
        <div>
            <h1>Product List</h1>

            {Products.length === 0 ? (
                <p>No products available. Add your first product!</p>
            ) : (
                Products.map((product) => (
                    <Items
                        key={product.id}
                        product={product}
                        OnDelete={deleteProduct}
                        quantChange={changeQuantity}
                        onEdit={startEdit}
                    />
                ))
            )}
        </div>
    );
}

export default ProductList;
