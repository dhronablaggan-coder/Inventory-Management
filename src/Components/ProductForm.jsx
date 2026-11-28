import {useContext} from "react";
import InventoryContext from "../InventoryContexts"
import { useState , useReducer } from "react";
import { v4 as uuidv4 } from "uuid";


const initialState = {
    name: "",
    category: "",
    price: "",
    quantity: ""
}

const getInitialState = (editProduct)=>{
    if(editProduct){
        return {
            name : editProduct.name,
            category : editProduct.category,
            price : String(editProduct.price),
            quantity : String(editProduct.quantity)
        }
    }
    return initialState;

}



const formReducer = (state , action)=>{
    if(action.type === "Change"){
        return {
            ...state,
            [action.payload.name] : action.payload.value
        }
    }
    if(action.type === "Reset"){
        return initialState;
    }
    return state;
}


function ProductForm() {
    
    const { addProduct , editProduct , cancelEdit , UpdatedProduct } = useContext(InventoryContext);
    const [error,setError]=useState("");
    const [formData , setFormData] = useReducer(formReducer , getInitialState(editProduct));


    const handleChange = (e) => {
       
        // const { name, value } = e.target;

        setFormData({
           type: "Change",
           payload:{
            name:e.target.name,
            value:e.target.value
           }
        })

    }

    const handleSubmit = (e) => {

        e.preventDefault();

        if(formData.name.trim()=== ""){
            setError("enter name please");
        return;
        }

        if(formData.category===""){
            setError("enter category please");
            return;

        }
        if(formData.price==="" || Number(formData.price) <=0){
            setError("must be greater than zero");
            return;

        }if(formData.quantity==="" || Number(formData.quantity) < 0){
            setError("must not be a negative value");
            return;

        }

        setError("");

        const newProduct ={
            id : uuidv4(),
            name : formData.name,
            category : formData.category,
            price : Number(formData.price),
            quantity : Number(formData.quantity)
        }
        if(editProduct){
            UpdatedProduct({
                ...newProduct,
                id:editProduct.id
            })
        } else {
             addProduct(newProduct);
        }

      

        setFormData({type: "Reset"});

        
    }
    return (
        <div>

            <h1>Product Form</h1>
            <br></br>

            
            <form onSubmit={handleSubmit}>

                <input type="text"
                    placeholder="enter product name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange} />

                <br></br>

                <select 
                    name="category"
                    value={formData.category}
                    onChange={handleChange}>
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Home">Home</option>
                </select>

                <br></br>

                <input
                    type="number"
                    placeholder="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange} />

                <br></br>

                <input
                    type="number"
                    placeholder="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange} />

                <br></br>

                 {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Submit</button>

                {editProduct && ( <button onClick = {cancelEdit} type="button ">Cancel Edit</button>)}

            </form>
        </div>
    )
}

export default ProductForm;