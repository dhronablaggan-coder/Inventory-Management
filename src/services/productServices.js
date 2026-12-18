
const BASE_URL = "http://localhost:3001/products";

// Common function for all API requests
const request = async (url, options = {}) => {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        } 
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};


// GET ALL PRODUCTS
export const getProducts = () => {
    return request(BASE_URL);
};


// CREATE PRODUCT
export const createProduct = (product) => {
    return request(BASE_URL, {
        method: "POST",
        body: JSON.stringify(product)
    });
};


// UPDATE PRODUCT
export const updateProduct = (id, product) => {
    return request(`${BASE_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(product)
    });
};


// DELETE PRODUCT
export const deleteProduct = (id) => {
    return request(`${BASE_URL}/${id}`, {
        method: "DELETE"
    });
};


// UPDATE STOCK
export const updateStock = (id, delta) => {
    return request(`${BASE_URL}/${id}/stocks`, {
        method: "PATCH",
        body: JSON.stringify({ delta })
    });
};
