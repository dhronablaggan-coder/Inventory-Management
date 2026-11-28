import  {createContext , useState} from "react";
import {v4 as uuidv4} from "uuid";

const InventoryContext = createContext();

export function InventoryProvider({children}) {

     const [Products , SetProducts] = useState( [
    {
        id : uuidv4(),
        name : "Almera",
        category : "furtniture",
        price : 10000,
        quantity : 10
    },
    
    {
        id : uuidv4(),
        name : "Mobie Phone",
        category : "Electronics",
        price : 18000,
        quantity : 5
    }
])

const [editProduct , setEditProduct] = useState(null);

const startEdit = (product)=>{
    setEditProduct(product);
}
const cancelEdit = (product)=>{
    setEditProduct(null);
}


const UpdatedProduct = (update_data)=>{
    SetProducts(Products.map((product)=>{
        if(product.id === update_data.id){
            return update_data;
        }
        return product;

    }))
    setEditProduct(null);
}

//add product
const addProduct = (newProduct)=>{
    SetProducts([...Products , newProduct])
}

//delete product
const  deleteProduct = (id)=>{
    SetProducts(Products.filter((product)=>product.id !== id)) 
}

//change quantity

const changeQuantity = (id, amount) => {
    SetProducts(Products.map((product) => {
      if (product.id === id) {
        return {
          ...product,
          quantity: Math.max(0, product.quantity + amount)
        };
      }
      return product;
    }))
}
return (
    <InventoryContext.Provider
     value ={{Products , addProduct ,  SetProducts , deleteProduct , changeQuantity , editProduct , startEdit , cancelEdit , UpdatedProduct}}>{children}</InventoryContext.Provider>
)
}

export default InventoryContext;