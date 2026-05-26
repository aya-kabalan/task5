
import { useState } from "react";
import Form from "../components/Form";
import type { logInData } from "../Interfaces/interfaces";
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";
const SignIn = () => {
    const [data,setData]=useState<logInData >({
        email:"",
        password:""
    })
    
    const navigate=useNavigate()
    const handleLogin = () =>{
        if(data.email != "" && data.password!=""){
        axios.post("https://dashboard-i552.onrender.com/api/login",data,{
            headers:{
                "Accept":"application/json",
            }
        })
    .then(res=>{
        localStorage.setItem("token" , `Bearer ${res.data.token}`)
        navigate("/dashboard")
    })
    .catch(err=>console.log(err))
}
    }
return (
    <>
            <Form
                title="Image/Logo(1).png"
                subtitle="Sign In"
                parghraph="Enter your credentials to access your account"
                inputs={[
                        {
                            name:"email",
                            type:"email",
                            placeholder:"Enter your email",
                            label:"Email",
                        },
                        {
                            name:"password",
                            type:"password",
                            placeholder:"Enter your password",
                            label:"Password",
                        },
                ]}
                submit="SIGN IN"
                setData={setData}
                onSubmitAction={handleLogin}
            />
            <p className="auth-switch-text">
                Don't have an account? <Link to="/signup">Create one</Link>
            </p>
            </>
    );
}
export default SignIn
