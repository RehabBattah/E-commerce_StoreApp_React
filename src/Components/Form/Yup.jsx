import React from 'react'
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import login from '../Redux/Action'

function Yup() {
  
const schema = yup.object({
    name: yup.string().required('Name is required '),
    email: yup.string().email('Invald mail').required('Mail is required'),
  });
  let navigate = useNavigate();

  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema)
  });

  const dispatch = useDispatch();
  const onSubmit = (data) => {
    console.log(data);
    dispatch(login(data.name));
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("name")}
        placeholder="Your name"
      />
      <p>{errors.name?.message}</p>

      <input
        type="email"
        {...register("email")}
        placeholder="Your mail"
      />
      <p>{errors.email?.message}</p>

      <button type="submit">Send</button>
    </form>
  );
}

export default Yup
