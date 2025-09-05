import { toast } from "react-toastify"
import axios from "../../apis/axiosConfig"
import { loaduser, logoutuser } from "../Reducers/userSlice"
import { useNavigate } from "react-router-dom"

// Register User
export const asyncRegisterUser = (user) => async (dispatch) => {
  try {
    let res = await axios.post("/users", user)
    // console.log("Register response:", res.data)

    // save immediately after register
    localStorage.setItem("user", JSON.stringify(res.data))
    dispatch(loaduser(res.data))
  } catch (error) {
    console.log("Register error:", error)
    toast.error("Registration failed !!")
  }
}

// Login User
export const asyncLoginUser = (user) => async (dispatch) => {
  try {
    const { data } = await axios.get(
      `/users?email=${user.email}&password=${user.password}`
    )
    // console.log("Login API response:", data)
    // toast.success("login Successfully")

    if (data && data.length > 0) {
      localStorage.setItem("user", JSON.stringify(data[0]))
      dispatch(loaduser(data[0]))
      // toast.success("Welcome")
      dispatch(asyncCurrentUser())
      // console.log("User saved to localStorage:", data[0])
    } else {
      toast.error("Invalid credentials, user not found")
    }
  } catch (error) {
    console.log("Login error:", error)
  }
}

// Logout User
export const asyncLogoutUser = () => async (dispatch) => {
  try {
    localStorage.removeItem("user")
    dispatch(logoutuser())   // ✅ Redux se bhi user hatao
    toast.success("USER LOGGED OUT!!")
  } catch (error) {
    console.log("Logout error:", error)
    toast.error("Something Error")
  }
}

// Current User
export const asyncCurrentUser = () => async (dispatch) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"))
    if (user) {
      dispatch(loaduser(user))
      // console.log("Loaded user from localStorage:", user)
    } else {
      // toast.error("User not Logged in !!")
    }
  } catch (error) {
    console.log("Current user error:", error)
  }
}

export const asyncUpdateUser = (id, user) => async (dispatch) => {
  try {
    const res = await axios.patch(`/users/${id}`, user)

    // Save updated user object
    localStorage.setItem("user", JSON.stringify(res.data))

    // Redux state update
    dispatch(loaduser(res.data))

    // console.log("User updated:", res.data)

  } catch (error) {
    console.log("Update user error:", error)
  }
}

export const asyncDeleteUser = (id) =>async(dispatch)=>{
  try {
    await axios.delete("/users/"+id);
    dispatch(asyncLogoutUser())
    toast.success("DELETED SUCCESSFULLY "

    )
  } catch (error) {
    console.log(error)
  }
}

export const addToCart = (product) => (dispatch, getState) => {
  const { user } = getState().userReducer;

  // Agar user login nahi hai to false return karo
  if (!user) {
    toast.error("❌ Log in First.");
    return false;
  }

  const copyuser = { ...user, cart: [...(user.cart || [])] };

  const existingIndex = copyuser.cart.findIndex(
    (item) => item.product.id === product.id
  );

  if (existingIndex === -1) {
    copyuser.cart.push({ product, quantity: 1 });
  } else {
    copyuser.cart[existingIndex] = {
      product,
      quantity: copyuser.cart[existingIndex].quantity + 1,
    };
  }

  dispatch(asyncUpdateUser(copyuser.id, copyuser));
  return true; // ✅ cart update success
};
