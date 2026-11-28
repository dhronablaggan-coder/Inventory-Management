function Items({product , OnDelete , quantChange , onEdit}){
    return(
        <div>

            <br></br>
            <hr></hr>
            <p>product : {product.name}</p>
       
            <p>category : {product.category}</p>
           
            <p>price : {product.price}</p>
           
            <p>quantity : {product.quantity}</p>

            <p>Total value : {product.price * product.quantity}</p>


            {
                product.quantity === 0 ?(
                    <p>Out of Stock</p>
                ) : product.quantity <=5 ?(
                    <p>Low Stock</p>
                ): null
            }
           

      <button onClick ={()=>onEdit(product)}>Edit Item</button>
      <button onClick={()=>OnDelete(product.id)}>DeleteItem</button>

      <button onClick={()=>quantChange(product.id , 1)}>
        +</button>

      <button disabled={product.quantity === 0} onClick={()=>quantChange(product.id , -1)}>
        -</button>

        </div>
    )
}

export default Items;