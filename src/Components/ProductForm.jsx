
import { useContext, useState, useReducer } from "react";
import InventoryContext from "../InventoryContexts";

const initialState = {
    name: "",
    category: "",
    price: "",
    quantity: ""
};

const getInitialState = (editProduct) => {
    if (editProduct) {
        return {
            name: editProduct.name,
            category: editProduct.category,
            price: String(editProduct.price),
            quantity: String(editProduct.quantity)
        };
    }

    return initialState;
};

const formReducer = (state, action) => {
    if (action.type === "Change") {
        return {
            ...state,
            [action.payload.name]: action.payload.value
        };
    }

    if (action.type === "Reset") {
        return initialState;
    }

    return state;
};

function ProductForm() {

    const {
        addProduct,
        editProduct,
        cancelEdit,
        UpdatedProduct
    } = useContext(InventoryContext);

    const [error, setError] = useState("");

    const [formData, setFormData] = useReducer(
        formReducer,
        getInitialState(editProduct)
    );

    const handleChange = (e) => {
        setFormData({
            type: "Change",
            payload: {
                name: e.target.name,
                value: e.target.value
            }
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.name.trim() === "") {
            setError("Enter name please");
            return;
        }

        if (formData.category === "") {
            setError("Enter category please");
            return;
        }

        if (formData.price === "" || Number(formData.price) <= 0) {
            setError("Price must be greater than zero");
            return;
        }

        if (formData.quantity === "" || Number(formData.quantity) < 0) {
            setError("Quantity must not be negative");
            return;
        }

        setError("");

        const newProduct = {
            name: formData.name,
            category: formData.category,
            price: Number(formData.price),
            quantity: Number(formData.quantity)
        };

        try {

            if (editProduct) {
                await UpdatedProduct({
                    ...newProduct,
                    id: editProduct.id
                });
            } else {
                await addProduct(newProduct);
            }

            setFormData({ type: "Reset" });

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>

            <h1>Product Form</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter product name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <br />

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                >
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Home">Home</option>
                </select>

                <br />

                <input
                    type="number"
                    placeholder="Price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                />

                <br />

                <input
                    type="number"
                    placeholder="Quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                />

                <br />

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">
                    {editProduct ? "Update Product" : "Add Product"}
                </button>

                {editProduct && (
                    <button onClick={cancelEdit} type="button">
                        Cancel Edit
                    </button>
                )}

            </form>
        </div>
    );
}

export default ProductForm;
