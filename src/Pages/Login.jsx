import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncLoginUser } from "../store/actions/userAction";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Form Data:", data);

    // Dispatch asyncLoginUser with email & password
    dispatch(asyncLoginUser(data));

    reset();
    navigate("/products"); // redirect to home/dashboard after login
  };

  return (
    <div className="w-full flex justify-center items-center h-screen bg-gray-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 rounded-2xl shadow-2xl w-[450px] flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold text-center underline">Login</h2>
        <p className="text-gray-500 text-center text-sm">
          Please enter your credentials to continue
        </p>

        {/* Email */}
        <input
          type="text"
          placeholder="Enter your Email"
          {...register("email", { required: "Email is required" })}
          className="border-b outline-none p-2"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your Password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          className="border-b outline-none p-2"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}

        {/* Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
