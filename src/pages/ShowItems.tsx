import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import "./ShowItems.css";

const ShowItems = () => {
    const navigate = useNavigate();
    const [data, setData] = useState<Array<any>>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);

    useEffect(() => {
        axios.get("https://dashboard-i552.onrender.com/api/items", {
            headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
        })
        .then(res => setData(res.data))
        .catch(err => console.error("Error:", err));
    }, []);

    const handleDelete = () => {
        if (itemToDelete) {
            axios.delete(`https://dashboard-i552.onrender.com/api/items/${itemToDelete}`, {
                headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
            })
            .then(() => {
                setShowModal(false);
                setData(data.filter(item => item.id !== itemToDelete));
            });
        }
    };

    return (
        <div className="show-items-container">
            {showModal && (
                <div className="modal-overlay">
                    <div className="delete-modal">
                        <h3>ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?</h3>
                        <div className="modal-btns">
                            <button onClick={handleDelete} className="delete-btn">Yes</button>
                            <button onClick={() => setShowModal(false)} className="edit-btn">No</button>
                        </div>
                    </div>
                </div>
            )}

            <div className="header-actions">
                <input type="text" placeholder="Search product by name" onChange={(e) => setSearchTerm(e.target.value)} />
                <Link to="/dashboard/add" className="add-btn">ADD NEW PRODUCT</Link>
            </div>

            <div className="products-grid">
                {data.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase())).map(item => (
                    <div key={item.id} className="product-card" onClick={() => navigate(`/dashboard/items/${item.id}`)}>
                        <img src={item.image_url} alt={item.name} />
                        <h3>{item.name}</h3>
                        
                        <div className="actions-overlay">
                            <Link to={`/dashboard/edit/${item.id}`} className="edit-btn" onClick={(e) => e.stopPropagation()}>Edit</Link>
                            <button className="delete-btn" onClick={(e) => { e.stopPropagation(); setItemToDelete(item.id); setShowModal(true); }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default ShowItems;