import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ShowItemInfo.css"; 
const ShowItemInfo = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState<any>(null);

    useEffect(() => {
        axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`, {
            headers: { 
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
                "Accept": "application/json"
            }
        })
        .then(res => setItem(res.data))
        .catch(err => console.error("Error fetching item:", err));
    }, [id]);

    if (!item) return <div className="loading">Loading...</div>;

    return (
        <div className="info-container">
            <button onClick={() => navigate(-1)} className="back-btn">←</button>
            
            <div className="info-content">
                <h1>{item.name}</h1>
                <img src={item.image_url} alt={item.name} />
                <div className="info-details">
                    <p><strong>Price:</strong> {item.price}$</p>
                    <p><strong>Added At:</strong> {new Date(item.created_at).toLocaleDateString()}</p>
                    <p><strong>Updated At:</strong> {new Date(item.updated_at).toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    );
};

export default ShowItemInfo;