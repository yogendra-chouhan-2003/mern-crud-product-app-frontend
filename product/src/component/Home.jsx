import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
function Home() {
    const [state, setState] = useState([]);

    const [serach, setSearch] = useState("")
    const [store, setStore] = useState({
        name: "",
        price: "",
        description: ""
    })

    const filterData = state.filter((product) => {
        return (
            product.name.toLowerCase().includes(serach.toLowerCase())
        )
    });

    const navigate = useNavigate();

    const handleDelete = async (id) => {
        try {
            let del = await axios.delete(`http://localhost:3000/product/delete/${id}`)
            toast.error("Product delete Succesfully")
            fetchProduct();
        } catch (err) {
            console.log(err)
        }
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {

            if (store.name === "" || store.price === "" || store.description === "") {
                toast("Please don’t leave input boxes empty");
            }

            else {
                let res = await axios.post("http://localhost:3000/product/add", store);
                setStore({
                    name: "",
                    price: "",
                    description: ""
                })
                toast("Product add success")
                fetchProduct();
            }


        } catch (err) {
            console.log(err)
        }
    }

    const fetchProduct = async () => {
        try {
            let res = await axios.get("http://localhost:3000/product/get");
            setState(res.data.products)
            console.log(res.data.products)

        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchProduct();
    }, [])
    return <>
        <ToastContainer></ToastContainer>
        <div className="bg-info p-3 text-center text-white ">Product Management System
            <input type="text" className="ml-5" placeholder="Serach product by name.." value={serach} onChange={(e)=> setSearch(e.target.value)}/>
        </div>
        <div className="container mt-5">
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col md-4">
                        <input type="text" placeholder="Enter name..." className="form-control" value={store.name} onChange={(e) => setStore({ ...store, name: e.target.value })} required />
                    </div>


                    <div className="col md-4">
                        <input type="text" placeholder="Enter price..." className="form-control" value={store.price} onChange={(e) => setStore({ ...store, price: e.target.value })} required />
                    </div>

                    <div className="col md-4">
                        <input type="text" placeholder="Enter description..." className="form-control" value={store.description} onChange={(e) => setStore({ ...store, description: e.target.value })} required />
                    </div>
                </div>

                <button className="btn btn-info mt-4"> Add Product</button>
            </form>

        </div>


    <div className="container mt-4">
      <div className="row">
        {filterData.map((product, index) => (
          <div className="col-md-4" key={index}>
            <div className="card shadow-lg mb-4">
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <h6 className="card-subtitle mb-2 text-muted">{product.price} Rs.</h6>
                <p className="card-text">{product.description}</p>
                <button className="btn btn-primary" onClick={() => navigate(`/Update/${product._id}`)}>Update</button>
                <button className="btn btn-danger ml-5" onClick={() => handleDelete(product._id)} >Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>


    </>
}

export default Home;