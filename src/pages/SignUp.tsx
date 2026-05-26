import { useEffect, useState } from "react";
import Form from "../components/Form";
import type { logUpData } from "../Interfaces/interfaces";
import { useNavigate } from "react-router-dom";
const SignUp = () => {
    const [data,setData]=useState< logUpData >({
        first_name:"",
        last_name:"",
        user_name:"",
        email:"",
        password:"",
        password_confirmation:"",
        profile_image:null })
        const navigate=useNavigate()
        useEffect(()=>{
            if(data.first_name !="" && data.profile_image!=null){
                const body=new FormData()
                body.append("first_name" , data.first_name)
                body.append("last_name", data.last_name)
                body.append("user_name", data.user_name) 
                body.append("email", data.email);
                body.append("password", data.password);
                body.append("password_confirmation", data.password_confirmation);
                body.append("profile_image", data.profile_image);
            fetch("https://dashboard-i552.onrender.com/api/register",{
                method:"POST",
                headers:{
                    "Accept":"application/json"
                },
            body
            })
    .then(res=>res.json())
    .then(res=>{
        localStorage.setItem("token" , `Bearer ${res.data.token}`)
        navigate("/dashboard")
    })
    .catch(err=>console.log(err))}
        },[data])
    return (
        <Form
            title="Image/Logo(1).png"
            subtitle="Sign Up"
            parghraph="Fill in the following fields to create an account."
            inputs={[
                {
                    name: "first_name",
                    type: "text",
                    placeholder: "First Name",
                    label: "Name",
                },
                {
                    name: "last_name",
                    type: "text",
                    placeholder: "Last Name",
                },
                {
                    name: "user_name",
                    type: "text",
                    placeholder: "user Name",
                },
                {
                    name: "email",
                    type: "email",
                    placeholder: "Enter your email",
                    label: "Email",
                },
                {
                    name: "password",
                    type: "password",
                    placeholder: "Enter password",
                    label: "Password",
                },
                {
                    name: "password_confirmation",
                    type: "password",
                    placeholder: "Re-enter password",
                },
                {
                    name: "profile_image",
                    type: "file",
                    placeholder: "",
                    label: " Image",
                }
            ]}
            submit="SIGN UP"
            setData={setData as React.Dispatch<React.SetStateAction<logUpData>>}
        />
    );
};

export default SignUp;