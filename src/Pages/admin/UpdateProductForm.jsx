import { useForm } from "react-hook-form"
import axios from "../../apis/axiosConfig"
import { useDispatch } from "react-redux"
import { asyncDeleteProduct, asyncLoadProducts, asyncUpdateProduct } from "../../store/actions/ProductsAction"
import { useNavigate } from "react-router-dom"

const UpdateProductForm = ({ product, onClose }) => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
    },
  })

  const dispatch = useDispatch()
  const Navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      await dispatch(asyncUpdateProduct(product.id, data));
      Navigate("/products")
    } catch (err) {
      console.error("Update error:", err)
    }
  }

  const deleteHandler=async ()=>{
    try {   
     await dispatch(asyncDeleteProduct(product.id))
      
    dispatch(asyncLoadProducts())
    Navigate("/products")
    } catch (error) {
      console.log(error)
    }
   
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-gray-50 p-6 rounded-2xl shadow-lg flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold">Update Product</h2>

      <input {...register("title")} className="border p-2 rounded" />
      <input {...register("price")} type="number" className="border p-2 rounded" />
      <textarea {...register("description")} className="border p-2 rounded" />
      <input {...register("category")} className="border p-2 rounded" />
      <input {...register("image")} className="border p-2 rounded" />

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Save
        </button>
        <button onClick={deleteHandler} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700" >Delete</button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default UpdateProductForm;
