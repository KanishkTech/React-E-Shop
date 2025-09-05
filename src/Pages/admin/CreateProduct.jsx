import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { nanoid } from "nanoid";
import { useDispatch } from "react-redux";
import { asyncCreateProduct } from "../../store/actions/ProductsAction";

const createProduct = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const dispatch = useDispatch()
  const submitHandler = (data) => {
    data.id=nanoid()
    // console.log("Product Data:", data);
    if (onSubmit) onSubmit(data);
    dispatch(asyncCreateProduct(data))

    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex justify-center items-center min-h-screen bg-gray-50"
    >
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="w-[400px] bg-white shadow-xl rounded-2xl p-6 flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold text-gray-800 text-center">
          Create Product
        </h2>
        <p className="text-sm text-gray-500 text-center">
          Fill in the product details below
        </p>

        {/* Title */}
        <div>
          <input
            type="text"
            placeholder="Product Title"
            {...register("title", { required: "Title is required" })}
            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Price */}
        <div>
          <input
            type="number"
            placeholder="Price"
            step="0.01"
            {...register("price", {
              required: "Price is required",
              min: { value: 1, message: "Price must be greater than 0" }
            })}
            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.price && (
            <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <textarea
            placeholder="Description"
            rows="3"
            {...register("description", { required: "Description is required" })}
            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <select
            {...register("category", { required: "Category is required" })}
            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Select Category</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelery</option>
          </select>
          {errors.category && (
            <p className="text-red-500 text-xs mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        {/* Image */}
        <div>
          <input
            type="url"
            placeholder="Image URL"
            {...register("image", { required: "Image URL is required" })}
            className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.image && (
            <p className="text-red-500 text-xs mt-1">{errors.image.message}</p>
          )}
        </div>

        {/* Submit */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Save Product
        </motion.button>
      </form>
    </motion.div>
  );
};

export default createProduct;
