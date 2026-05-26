import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import "./Dashboard.css"
const Dashboard = () => {
    const navigate=useNavigate()
        useEffect(()=>{
        if(!localStorage.getItem("token")){
            navigate("/")
        }
        },[])
        const logout=()=>{
            if(localStorage.getItem("token")){
                fetch("https://dashboard-i552.onrender.com/api/logout",{
                    method:"POST",
                    headers:{
                        "AUTHORIZATION"  :localStorage.getItem("token") ?? "",
                        "Accept":"application/json"
                    }
                })
                .then(res=>res.json())
                .then(res=>{
                    console.log(res)
                    navigate("/")
                    localStorage.removeItem("token")
                })
                .catch(err=>console.log(err))
            }
        }
    return (
        <div className="dashboard-container">
                <aside className="sidebar">
                    <img src="/Image/Logo(1).png" className="logo"></img>
                    
                    <div className="user-profile">
                        <img src="/Image/photo.png" alt="Mohammed Alkordy" />
                        <p>Mohammed Alkordy</p>
                    </div>

                    <nav className="nav-links">
                        <p className="nav-item active"><img src="/Image/icon1.png"/> Products</p>
                        <p className="nav-item"> <img src="/Image/icon2.png"/>Favorites</p>
                        <p className="nav-item"> <img src="/Image/icon3.png"/>Order list</p>
                    </nav>

                    <button className="logout-btn" onClick={logout}>
                        Logout <img src="/Image/icon4.png"/>
                    </button>
                </aside>

                <main className="main-content">
                    <Outlet />
                </main>
            </div>
    )
}
export default Dashboard
