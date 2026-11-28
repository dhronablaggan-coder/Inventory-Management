import Items from "./Items";
import {useState} from "react";
import {v4 as uuidv4} from "uuid";
import InventoryContext from "../InventoryContexts";
import {useContext} from "react";



function ProductList(){

    const {

        Products,
        addProduct,
        deleteProduct,
        changeQuantity,
        startEdit,
    } = useContext(InventoryContext);
    

  

    return(
        <div>
            <h1>Product List</h1>

            <button onClick={addProduct}>add products</button>
            {
                Products.map((product)=>{
                    return(
                    <Items key={product.id} product={product} OnDelete={deleteProduct} quantChange={changeQuantity} onEdit={startEdit}/>
                    )

                })
            }

            
        </div>
    )
}
    

export default ProductList;