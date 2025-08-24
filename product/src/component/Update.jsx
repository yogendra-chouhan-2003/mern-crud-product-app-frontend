import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

function Update() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: ""
    });

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/product/get/${id}`);
                setFormData(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchStudent();
    }, [id]);

    const handleChange = (e) => {
        setFormData({...formData,[e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:3000/product/update/${id}`, formData);
            toast("Update success");
            navigate("/");
        } catch (err) {
            console.error(err);
        }
    };

    return <>
        <ToastContainer></ToastContainer>

        <div className="container">
            <form onSubmit={handleSubmit}>

                <div className="col-md-6 mt p-2">

                    <input type="text" name="name" placeholder="Enter a Name" className="form-control" value={formData.name} onChange={handleChange}/>

                </div>

                <div className="col-md-6 mt-3 p-2">

                    <input type="text" name="price" placeholder="Enter an price" className="form-control" value={formData.price} onChange={handleChange} />
                </div>

                <div className="col-md-6 mt-3 p-2">
                    <input type="text" name="description" placeholder="Enter a description" className="form-control" value={formData.description} onChange={handleChange}/>
                </div>

                <div className="col mt-3 p-2">
                    <button className="btn btn-primary">Submit</button>
                </div>
            </form>
        </div>
    </>
}

export default Update;
