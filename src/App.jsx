import Header from "./Components/header";
import ProductList from "./Components/ProductList";
import ProductFrom from "./Components/ProductForm";
import {useState} from "react";
import {useContext} from "react";
import InventoryContext from "./InventoryContexts.jsx";

function App() {
  const [Count , SetCount] = useState(0);
  const {editProduct} = useContext(InventoryContext);
  return(
    <div>
      <h1>{Count}</h1>

      <button onClick={()=>{SetCount(Count + 1)}}>INCREASE</button>
      <button onClick={()=>{SetCount(Count - 1)}}>DECREASE</button>
      
      <Header/>
      <hr />
      <br>
      </br>
      <ProductFrom key={editProduct?.id || "new"}/>
      <hr />
      <br></br>
      <ProductList/>
      
   
    </div>
  )
}

export default App;