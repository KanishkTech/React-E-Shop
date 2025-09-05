import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useForm } from "react-hook-form"; // 👈 isme aapke user update ka action hoga
import { useNavigate } from "react-router-dom";
import { asyncDeleteUser, asyncUpdateUser } from "../../store/actions/userAction";

const ProfileUser = () => {
  const [isEditing, setIsEditing] = useState(false);
  const user = useSelector((state) => state.userReducer.user) 
//   console.log(user)  
  const dispatch = useDispatch();
  const navigate = useNavigate()

  // react-hook-form setup with defaultValues
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
      password:user?.password || ""
    },
  });

  // Save handler
  const updateUserHandler = (data) => {
    console.log("Updated user:", data);
    dispatch(asyncUpdateUser(user.id,data));  // 👈 is action ko use karke redux me update kar do
    reset(data); // reset form with updated values
    setIsEditing(false);
  };

  const handleDelete = (user)=>{
    dispatch(asyncDeleteUser(user.id))
    navigate('/products')
    // console.log("DE:ETE")
  }

  // useEffect(()=>{

  // },[])

  return (
    <div className=" h-screen w-full">
        <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b">
        <button type="button" onClick={()=>{navigate('/products')}} className="text-gray-600 hover:text-black">⬅ Back</button>
        <h1 className="text-lg font-semibold">Profile</h1>
        <button
          className="text-blue-600 font-semibold"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel" : "Edit"}
        </button>
      </div>

      {/* Profile Image */}
      <div className="flex flex-col items-center p-6">
        {/* <img
          src={user?.avatar || "https://via.placeholder.com/100"}
          alt="profile"
          className="w-28 h-28 rounded-full object-cover border-4 border-gray-200 shadow-md"
        /> */}

        {!isEditing ? (
          <h2 className="mt-4 text-xl font-bold">{user?.name}</h2>
        ) : (
          <input
            {...register("name", { required: true })}
            className="mt-4 text-xl font-bold border-b p-1 text-center w-full"
          />
        )}
        {errors.name && (
          <p className="text-red-500 text-sm">Name is required</p>
        )}
      </div>

      {/* Info Section */}
      <form onSubmit={handleSubmit(updateUserHandler)} className="px-6 py-4 space-y-4">
        {/* Email */}
        <div>
          <label className="text-gray-500 text-sm">Email</label>
          {!isEditing ? (
            <p className="text-gray-800 font-medium">{user?.email}</p>
          ) : (
            <input
              {...register("email", { required: true })}
              className="w-full border-b p-1"
            />
          )}
          {errors.email && (
            <p className="text-red-500 text-sm">Email is required</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="text-gray-500 text-sm">Phone</label>
          {!isEditing ? (
            <p className="text-gray-800 font-medium">{user?.phone}</p>
          ) : (
            <input
              {...register("phone")}
              className="w-full border-b p-1"
            />
          )}
        </div>

        {/* Address */}
        <div>
          <label className="text-gray-500 text-sm">Address</label>
          {!isEditing ? (
            <p className="text-gray-800 font-medium">{user?.address}</p>
          ) : (
            <input
              {...register("address")}
              className="w-full border-b p-1"
            />
          )}
        </div>

          {/* <div>
          <label className="text-gray-500 text-sm">Password</label>
          {!isEditing ? (
            <p className="text-gray-800 font-medium">{user?.password}</p>
          ) : (
            <input
              {...register("password")}
              className="w-full border-b p-1"
            
            />
          )}
        </div> */}

        {/* Save button */}
        {isEditing && (
            <div  className="flex gap-10">

            
          <div className="pt-4 ">
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
            >
              Save Changes
            </button>
          </div>
          <div className="pt-4 ">
            <button
            type="button"
              onClick={()=>handleDelete(user)}
              className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition"
            >
              Delete Account
            </button>
          </div>
          </div>

        )}
      </form>
    </div>
    </div>
    
  );
};

export default ProfileUser;
