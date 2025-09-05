import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { logoutuser } from "../store/Reducers/userSlice";

const Nav = () => {
  const user = JSON.parse(localStorage.getItem("user")) // make sure this path matches store.js

  // console.log(, user.isAdmin) // 👈 Debug 
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const HandleLogout = () => {
    dispatch(logoutuser());   // redux + localStorage clear
    navigate("/");       // ✅ redirect
  };

  return (
    <nav className="flex justify-center items-center gap-10 py-5">
      {/* <NavLink to="/" className="outline-none font-semibold">
        Home
      </NavLink> */}
      <NavLink to="/products" className="outline-none font-semibold">
        Products
      </NavLink>
      

      {user ? (
        <>
          <NavLink to="/cart" className="outline-none font-semibold">
            Cart
          </NavLink>
          <NavLink to='/user/profile' className="outline-none font-semibold" >Profile</NavLink>
          
          

          {user.isAdmin ? (
            <>
            <NavLink
              to="/admin/create-product"
              className="outline-none font-semibold"
            >
              Create-Product
            </NavLink>
            
            {/* <NavLink to='/user/profile'  >Profile</NavLink> */}

            </>
            
            
          ) : null}
          <NavLink onClick={HandleLogout} className='bg-red-600 text-white font-bold px-2 py-1 absolute right-14 rounded'>Log-out</NavLink>
        </>
      ) : (
        <NavLink to="/login" className="outline-none border px-2 py-2 rounded font-semibold">
          Login/register
        </NavLink>
      )}
    </nav>
  )
}

export default Nav;