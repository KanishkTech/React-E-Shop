import axios from "../../apis/axiosConfig"
import { loadproducts } from "../Reducers/productSlice"

export const asyncLoadProducts = () => async (dispatch) => {
  try {
    const { data } = await axios.get("/products")
    dispatch(loadproducts(data))
  } catch (error) {
    console.log(error)
  }
}

export const asyncCreateProduct = (product) => async (dispatch) => {
  try {
    const { data } = await axios.post("/products", product)
    // console.log("Product created:", data)

    // Ab existing products ke sath update karna hoga
    const allProducts = await axios.get("/products")
    dispatch(loadproducts(allProducts.data))   // ✅ store update hoga
  } catch (error) {
    console.log(error)
  }
}


// Product update action
export const asyncUpdateProduct = (id, updatedProduct) => async (dispatch) => {
  try {
    const { data } = await axios.patch(`/products/${id}`, updatedProduct);

    // Optional: agar tumhe Redux store update karna hai to ek reducer action call karo
    dispatch(asyncLoadProducts());

    return data;
  } catch (error) {
    console.log("Error updating product:", error);
    throw error;
  }
};


export const asyncDeleteProduct = (id)=>(dispatch)=>{
  try {
    axios.delete("/products/"+id)
    dispatch(asyncLoadProducts())
    
  } catch (error) {
    console.log(error)
  }
}
