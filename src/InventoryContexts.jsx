import  {createContext , useState , useEffect} from "react";

import {
    getProducts as fetchProducts,
    createProduct as addProductAPI,
    updateProduct as updateProductAPI,
    deleteProduct as deleteProductAPI,
    updateStock as updateStockAPI
} from "./services/productServices";

const InventoryContext = createContext();

export function InventoryProvider({children}) {

    const [Products , SetProducts] = useState([]);
    const [editProduct , setEditProduct] = useState(null);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState(null);


    //mongo_db ki id ko frontend ki id m convert krna 
    const formatProduct = (product)=>({
        ...product,
        id:product._id
    })


    //database se product fetch krna


    const loadProducts = async () => {
    try {
        setLoading(true);

        const data = await fetchProducts();

        SetProducts(data.map(formatProduct));

    } catch (error) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    loadProducts();
}, []);

const startEdit = (product)=>{
    setEditProduct(product);
}
const cancelEdit = (product)=>{
    setEditProduct(null);
}


// const UpdatedProduct = (update_data)=>{
//     SetProducts(Products.map((product)=>{
//         if(product.id === update_data.id){
//             return update_data;
//         }
//         return product;

//     }))
//     setEditProduct(null);
// }

//add product

const addProduct = async (newProduct) => {
    try {
        const savedProduct = await addProductAPI(newProduct);

        SetProducts((prev) => [
            ...prev,
            formatProduct(savedProduct)
        ]);

    } catch (error) {
        setError(error.message);
        throw error;
    }
};

//update product
  const UpdatedProduct = async (update_data) => {
        try {
            const updated = await updateProductAPI(
                update_data.id,
                update_data
            );

            const formattedProduct = formatProduct(updated);

            SetProducts((prev) =>
                prev.map((product) =>
                    product.id === formattedProduct.id
                        ? formattedProduct
                        : product
                )
            );

            setEditProduct(null);

        } catch (error) {
            setError(error.message);
            throw error;
        }
    };


//delete product
const deleteProduct = async (id) => {
    try {
        await deleteProductAPI(id);

        SetProducts((prev) =>
            prev.filter((product) => product.id !== id)
        );
        } catch (error) {
            setError(error.message);
            throw error;
        }
    };

//change quantity

const changeQuantity = async (id, amount) => {
    try {
        const updated = await updateStockAPI(id, amount);

        const formattedProduct = formatProduct(updated);

        SetProducts((prev) =>
            prev.map((product) =>
                product.id === id
                    ? formattedProduct
                    : product
            )
        );
    }catch (error) {
            setError(error.message);
            throw error;
        }
    };

return (
    <InventoryContext.Provider
    value={{
                Products,
                addProduct,
                deleteProduct,
                changeQuantity,
                editProduct,
                startEdit,
                cancelEdit,
                UpdatedProduct,
                loading,
                error
            }}>{children}</InventoryContext.Provider>
)
}

export default InventoryContext;