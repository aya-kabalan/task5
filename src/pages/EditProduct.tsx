import { useEffect, useState } from "react"
import Form from "../components/Form"
import type { item} from "../Interfaces/interfaces"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"
import "./EditProduct.css"
export type ItemCreated = Omit<item ,"created_at" | "id" | "image_url" |  "updated_at"  > & {
  image:Blob,
  submit:boolean
}
const EditProduct = () => {
  const [data,setData]=useState <ItemCreated>()
  const [oldData,setOldData]=useState <item>()
  const [submit,setSubmit]=useState <boolean>(false)
  const navigate=useNavigate()
  const {id} =useParams()

  useEffect(()=>{
    axios.get(`https://dashboard-i552.onrender.com/api/items/${id}`,{
      headers:{
      "AUTHORIZATION":localStorage.getItem("token"),
      "Accept":"application/json"
      }
    })
    .then(res=>setOldData(res.data))
    .catch(err=>console.log(err))
  },[])

useEffect(() => {
    if (submit && oldData) {
      const formData = new FormData();
      formData.append("name", data?.name || oldData.name);
      formData.append("price", (data?.price ? parseInt(data.price.toString()) : parseInt(oldData.price.toString())).toString());
      if (data?.image) {
        formData.append("image", data.image);
      }
      formData.append("_method", "PUT");
      axios.post(`https://dashboard-i552.onrender.com/api/items/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "AUTHORIZATION": localStorage.getItem("token"),
          "Accept": "application/json"
        }
      })
      .then(res => {
        console.log("ok", res);
        navigate("/dashboard");
      })
      .catch(err => {
        console.error("error edit:", err.response?.data);
      });
    }
  }, [submit]); 

  return (
    <div className="edit-container">
      <div className="header-wrapper">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
            <img src="/Image/icon5.png"/>
        </button>
      </div>
        <h1 className="page-title">EDIT ITEM</h1>
      <div className="form-layout">
        <Form
          title=""
          subtitle=""
          parghraph=""
          inputs={[
              {
                  name: "name",
                  type: "text",
                  placeholder: "item Name",
                  label: "Name",
                  value: oldData?.name
              },
              {
                  name: "price",
                  type: "text",
                  placeholder: "item price",
                  value : oldData?.price,
                  label: "Price"
              },
              {
                  name: "image",
                  type: "file",
                  placeholder: "",
                  label: "Image",
                  value: oldData?.image_url
              }
          ]}
          submit="Save"
          setData={setData}
          setSubmit={setSubmit}
        />
      </div>
    </div>
  )
}

export default EditProduct
