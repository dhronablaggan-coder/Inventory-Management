
function Items({ product, OnDelete, quantChange, onEdit }) {

    const handleDelete = async () => {
        try {
            await OnDelete(product.id);
        } catch (error) {
            alert(error.message);
        }
    };

    const handleQuantityChange = async (amount) => {
        try {
            await quantChange(product.id, amount);
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div>

            <br />
            <hr />

            <p>Product: {product.name}</p>
            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Quantity: {product.quantity}</p>

            <p>
                Total value: {product.price * product.quantity}
            </p>

            {
                product.quantity === 0 ? (
                    <p>Out of Stock</p>
                ) : product.quantity <= 5 ? (
                    <p>Low Stock</p>
                ) : null
            }

            <button onClick={() => onEdit(product)}>
                Edit Item
            </button>

            <button onClick={handleDelete}>
                Delete Item
            </button>

            <button onClick={() => handleQuantityChange(1)}>
                +
            </button>

            <button
                disabled={product.quantity === 0}
                onClick={() => handleQuantityChange(-1)}
            >
                -
            </button>

        </div>
    );
}

export default Items;
