import React from 'react';
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { login } from '../Reduxx/slices/authSlice'; 

function LogHook() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const toastSuccess = () =>
    toast.success("Login Successfully 🌟", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
    });
  const onSubmit = (data) => {
    dispatch(login(data));
    toastSuccess();
    setTimeout(() => {
    navigate("/");
  }, 1200);
  };


  return (
    <div className="container-fluid d-flex justify-content-center  mt-5 pt-5 login-linear ">
      <form onSubmit={handleSubmit(onSubmit)}
        className="container col-2 shadow-lg mt-5 p-4 pt-5 w-50 d-flex flex-column justify-content-between bg-white rounded-3"
        style={{ height: "400px" }}
      >
        <div className="mb-3">
          <label className="form-label ">First Name</label>
          <input
            {...register("firstName", { required: "Your Name is required" })}
            className={`form-control `}
          />
          {errors.firstName && (
            <div className="alert alert-danger my-2 p-1">
              {errors.firstName.message}
            </div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label ">Email</label>
          <input
            {...register("email", {
              required: "Enter your email ",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/i,
                message: "Enter valid email",
              },
            })}
            className={`form-control }`}
          />
          {errors.email && 
           (
            <div className="alert alert-danger my-2 p-1">
              {errors.email.message}
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary form-control w-50 m-auto">Login </button>

        <ToastContainer />
      </form>
    </div>
  );
}

export default LogHook;
