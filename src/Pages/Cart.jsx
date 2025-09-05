import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { asyncUpdateUser } from "../store/actions/userAction"; // make sure this is imported

const Cart = () => {
  const user = useSelector((state) => state.userReducer.user);
  const dispatch = useDispatch();

  if (!user?.cart || user.cart.length === 0) {
    return <div className="p-4 text-center">🛒 Your cart is empty</div>;
  }

  // ✅ Increase Quantity
  const increaseQuantityHandler = (index) => {
    const copyuser = { ...user, cart: [...user.cart] };

    copyuser.cart[index] = {
      ...copyuser.cart[index],
      quantity: copyuser.cart[index].quantity + 1,
    };

    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  // ✅ Decrease Quantity
  const decreaseQuantityHandler = (index) => {
    const copyuser = { ...user, cart: [...user.cart] };

    if (copyuser.cart[index].quantity > 1) {
      copyuser.cart[index] = {
        ...copyuser.cart[index],
        quantity: copyuser.cart[index].quantity - 1, // 👈 FIXED (was +1 before)
      };
    } else {
      // Agar quantity 1 thi aur minus kiya -> remove
      copyuser.cart.splice(index, 1);
    }

    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  // ✅ Remove item directly
  const removeItemHandler = (index) => {
    const copyuser = { ...user, cart: [...user.cart] };
    copyuser.cart.splice(index, 1);

    dispatch(asyncUpdateUser(copyuser.id, copyuser));
  };

  // ✅ Render Cart Items
  const render = user.cart.map((item, index) => {
    return (
      <div
        key={item.product.id}
        className="flex items-center justify-between p-6 border-b "
      >
        {/* Product Info */}
        <div className="flex items-center gap-4">
          <img
            src={item.product.image || "https://via.placeholder.com/80"}
            alt={item.product.title}
            className="w-20 h-fit object-cover object-top-left rounded"
          />
          <div>
            <h2 className="font-semibold">{item.product.title}</h2>
            <p className="text-gray-500 text-sm">{item.product.category}</p>
          </div>
        </div>

        {/* Right - Price & Controls */}
        <div className="text-right">
          <p className="font-semibold">₹ {item.product.price}</p>

          {/* Quantity Controls */}
          <div className="flex items-center justify-end gap-2 mt-2">
            <button
              onClick={() => decreaseQuantityHandler(index)}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              onClick={() => increaseQuantityHandler(index)}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              +
            </button>
          </div>

          {/* Remove Button */}
          <button
            onClick={() => removeItemHandler(index)}
            className="text-red-500 text-sm mt-2"
          >
            Remove
          </button>

          <p className="font-bold mt-2">
            Total: ₹ {item.quantity * item.product.price}
          </p>
        </div>
      </div>
    );
  });

  // ✅ Calculate Grand Total
  const grandTotal = user.cart.reduce(
    (total, item) => total + item.quantity * item.product.price,
    0
  );

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>
      {render}
      <div className="mt-6 text-right font-bold text-xl">
        Grand Total: ₹ {grandTotal}
      </div>
    </div>
  );
};

export default Cart;
