import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { handleError, handleSuccess } from "../Utils/toatMessage";

const BASE_URL = import.meta.env.VITE_BASE_URL;

function AddListing() {
    const navigate = useNavigate();
    const [itemData, setItemData] = useState({
        itemName: "",
        price: "0"
    });
    const [newImage, setNewImage] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);

    useEffect(() => {
        const userVerify = async () => {
            try {
                const verifyRes = await axios.post(`${BASE_URL}/Verify`, {}, { withCredentials: true });
                const { status } = verifyRes.data;
                if (!status) {
                    navigate("/login", { replace: true });
                }
            }
            catch (error) {
                console.log(error);
            }
        }

        userVerify();
    }, []);

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setItemData({
            ...itemData,
            [name]: value
        });
    }

    const handleOnNewImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNewImage(file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    }

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        const { price, itemName } = itemData;

        const formData = new FormData();
        formData.append("price", price);
        formData.append("itemName", itemName);
        if (newImage) {
            formData.append("image", newImage);
        }
        try {
            const newItemRes = await axios.post(`${BASE_URL}/marketItems/addItemListing`, formData, {
                withCredentials: true,
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            const { success, message } = newItemRes.data;
            if (success) {
                handleSuccess(message);
                setTimeout(() => {
                    navigate("/ShopkeeperWrapper", { replace: true });
                }, 1000);
            }
            else {
                handleError(message);
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="editPage">
            <div className="editTopBar">
                <h1>Add Item</h1>
            </div>

            <div className="editContainer">
                <form onSubmit={handleOnSubmit} className="editCard">
                    <div className="editImagePart">
                        <div className="previewContainer">
                            {previewImage ? (
                                <img src={previewImage} alt="previewImage" className="previewImg" />
                            ) : (
                                <div className="emptyImg">
                                    <i className="fa-solid fa-image emptyIcon"></i>
                                    <p>Image Preview</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="priceEditPart">
                        <div className="inputGroup">
                            <label className="fieldLabel">Item Name</label>
                            <input 
                                className="item-Name" 
                                type="text" 
                                placeholder="Enter Item Name..." 
                                name="itemName" 
                                value={itemData.itemName} 
                                onChange={handleOnChange} 
                                required
                            />
                        </div>

                        <div className="inputGroup">
                            <label className="fieldLabel">Current Price</label>
                            <div className="editInputBox">
                                <i className="fa-solid fa-indian-rupee-sign"></i>
                                <input 
                                    type="number" 
                                    className="editInput" 
                                    name="price" 
                                    value={itemData.price} 
                                    onChange={handleOnChange} 
                                    required
                                />
                            </div>
                        </div>

                        <div className="inputGroup">
                            <label className="fieldLabel">Upload Image</label>
                            <input 
                                type="file" 
                                className="fileUploadInput" 
                                name="image" 
                                accept="image/*"
                                onChange={handleOnNewImage} 
                            />
                        </div>

                        <button type="submit" className="editButton">
                            <i className="fa-solid fa-plus"></i> Add Item
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddListing;