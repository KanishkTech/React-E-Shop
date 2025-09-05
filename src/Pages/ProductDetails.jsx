import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { asyncLoadProducts } from "../store/actions/ProductsAction";
import axios from "../apis/axiosConfig";
import UpdateProductForm from "../Pages/admin/UpdateProductForm";
import { addToCart } from "../store/actions/userAction";
import { toast } from "react-toastify";


const ProductDetails = () => {
  const { id } = useParams();
  const navigate =useNavigate()
  const dispatch = useDispatch();
  const products = useSelector((state) => state.productReducer.products);
  // console.log(products); 
  const user = JSON.parse(localStorage.getItem("user"));

  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [singleProduct, setSingleProduct] = useState(null);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(asyncLoadProducts());
    } else {
      const found = products.find((p) => p.id === Number(id));
      setSingleProduct(found || null);
    }
  }, [products, id, dispatch]);

  useEffect(() => {
    if (!singleProduct) {
      axios
        .get(`/products/${id}`)
        .then((res) => setSingleProduct(res.data))
        .catch((err) => console.error("Error fetching product:", err));
    }
  }, [id, singleProduct]);

  if (!singleProduct) {
    return (
      <p className="text-center mt-10 text-gray-500">Loading product...</p>
    );
  }

  return (
    <div className="min-h-screen py-10 px-6">
      <div
        className={`grid gap-8 ${
          showUpdateForm ? "md:grid-cols-2" : "md:grid-cols-1"
        }`}
      >
        {/* LEFT: Product Details */}
        <div className="border rounded-2xl shadow-lg p-6 bg-white">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Image */}
            <div className="flex-1 flex justify-center">
              <img
                src={singleProduct.image}
                alt={singleProduct.title}
                className="h-72 object-contain"
              />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-4">
                  {singleProduct.title}
                </h1>
                <p className="text-gray-600 mb-4">
                  {singleProduct.description}
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  Category:{" "}
                  <span className="text-blue-600">
                    {singleProduct.category}
                  </span>
                </p>
                <p className="text-3xl font-bold mt-4">
                  ₹{singleProduct.price}
                </p>
              </div>
              <div className="flex gap-6 justify-between w-full mt-6">
                <button
                  onClick={() => {
                    if(!user){
                      navigate("/login")
                      toast.warning("login First")
                    }else{
                    dispatch(addToCart(singleProduct));
                    toast.success("Added to cart!");
                    }
                  }}
                  className="px-12 w-1/2 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
                {user?.isAdmin && (
                  <button
                    onClick={() => {
                      setShowUpdateForm(true)
                    
                    }}
                    className="bg-blue-600 w-1/3 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Update
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Update Form (only if admin clicks Update) */}
        {showUpdateForm && (
          <UpdateProductForm
            product={singleProduct}
            onClose={() => setShowUpdateForm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
