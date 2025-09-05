import { loadLazyProduct } from "../store/Reducers/productSlice";
import axios from "../apis/axiosConfig";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
const useInfiniteScroll = () => {
    
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.productReducer);
    const [hasMore, setHasMore] = useState(true);

    const fetchProducts = async () => {

    try {
      const { data } = await axios.get(
        `/products?_limit=6&_start=${products.length}`
      );

      if (data.length === 0) {
        setHasMore(false);
      } else {
        dispatch(loadLazyProduct(data));
      }
    } catch (error) {
      console.log(error);
    }
  };

    useEffect(() => {
    fetchProducts();
  }, []);
  
  return{products,hasMore,fetchProducts}
};

export default useInfiniteScroll;
