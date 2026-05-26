import { useEffect, useState } from "react"
import Form from "../components/Form"
import type { item } from "../Interfaces/interfaces"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import "./AddProduct.css"

export type ItemCreated = Omit<item, "created_at" | "id" | "image_url" | "updated_at"> & {
  image: Blob
}

const AddProduct = () => {
  const [data, setData] = useState<ItemCreated>()
  const navigate = useNavigate()

  useEffect(() => {
    if (data && data.name) {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("price", parseInt(data.price.toString().replace('$','')).toString());
      if (data.image) {
        formData.append("image", data.image);
      }
      axios.post("https://dashboard-i552.onrender.com/api/items", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "AUTHORIZATION": localStorage.getItem("token"),
          "Accept": "application/json"
        }
      })
        .then(res => {
          console.log(res)
          navigate("/dashboard")
        })
        .catch(err => console.log(err.response?.data))
    }
  }, [data])

  return (
    <div className="add-product-container">
          <div className="header-wrapper">
            <button className="back-btn" onClick={() => navigate("/dashboard")}>
            <img src="/Image/icon5.png"/>
        </button>
          </div>
          <h1 className="page-title">Add New Item</h1>
      <div className="form-layout">
        <Form
          title=""
          subtitle=""
          parghraph=""
          inputs={[
            { name: "name", type: "text", placeholder: "item Name", label: "Name" },
            { name: "price", type: "text", placeholder: "item price", label: "Price" },
            { name: "image", type: "file", placeholder: "", label: "Image" }
          ]}
          submit="Save"
          setData={setData}
        />
      </div>
    </div>
  )
}

export default AddProduct
