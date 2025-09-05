import { useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addToCart } from "../store/actions/userAction";
import InfiniteScroll from "react-infinite-scroll-component";
import useInfiniteScroll from "../utils/useInfiniteScroll"

const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, hasMore, fetchProducts } = useInfiniteScroll() || {};


  
  // 🔹 Add to cart handler
const handleAddToCart = (product) => {
  const result = dispatch(addToCart(product));

  if (result === false) {
    navigate("/login"); // ❌ user nahi hai → login bhejo
  } else {
    toast.success("✅ Product added to cart");
  }
};  

  // 🔹 Render products
  const renderProduct = products.map((product, index) => (
    <div
      key={`${product.id}-${index}`} // safe key to avoid duplicate warnings
      className="border-2 rounded-2xl shadow-md p-4 flex flex-col justify-between hover:scale-105 hover:shadow-xl transition duration-300 bg-white"
    >
      <Link to={`/product/${product.id}`}>
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-40 object-contain mb-4"
          />
        </div>
        <h2 className="font-semibold text-lg line-clamp-2">{product.title}</h2>
        <p className="text-sm text-gray-600 mt-2">
          {product.description.slice(0, 80)}...
          <span className="text-blue-500 font-semibold"> More</span>
        </p>
        <p className="text-xl font-bold mt-2">₹{product.price}</p>
      </Link>

      <button
        className="mt-4 bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
         onClick={() => handleAddToCart(product)}      >
        Add to Cart
      </button>
    </div>
  ));



  return (
    <div className="min-h-screen py-8 px-10">
      <h1 className="text-2xl font-bold text-center mb-8 underline">
        Products
      </h1>

      {products?.length > 0 ? (
        <InfiniteScroll
          dataLength={products.length}
          next={fetchProducts}
          hasMore={hasMore}
          loader={<h3 className="text-center">Loading....</h3>}
          endMessage={
            <p className="text-center mt-4">
              <b>Yay! You have seen it all 🎉</b>
            </p>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 py-8 px-10 lg:grid-cols-4 gap-6">
            {renderProduct}
          </div>
        </InfiniteScroll>
      ) : (
        <p className="text-center col-span-full text-gray-500">
          No products available
        </p>
      )}
    </div>
  );
};

export default Products;
