import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import axiosInstance from '../api/AxiosInstance'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
    const {register,handleSubmit,formState:{errors}}= useForm()
    const navigate = useNavigate()
    const submitHandler = async(data)=>{
        
        try{
            const res = await axiosInstance.post("/user/login",data)
            console.log("login response",res)
            if(res.status==200){
                localStorage.setItem("token",res.data.token)
                localStorage.setItem("role",res.data.role)
                toast.success("login success")
                navigate("/")

            }
        }catch(err){
            toast.error("error while login..")
        }
    }

  return (
    <div>
        <h1>LOGIN</h1>
        <form onSubmit={handleSubmit(submitHandler)}>
            <div>
                <label>Email</label>
                <input type='email' {...register("email")}></input>
            </div>
            <div>
                <label>PASSWORD</label>
                <input type='password' {...register("password")}></input>
            </div>
            <button type='submit'>LOGIN</button>
        </form>
    </div>
  )
}
