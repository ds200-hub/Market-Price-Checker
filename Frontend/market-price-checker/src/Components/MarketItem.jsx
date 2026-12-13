import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { roleContext } from "./ShopkeeperWrapper";
import { handleError, handleSuccess } from "../Utils/toatMessage";

const BASE_URL = import.meta.env.VITE_BASE_URL;

function MarketItem({ search }) {
    const { arole } = useContext(roleContext);
    const navigate = useNavigate();
    const [marketItem, setMarketItem] = useState([]);

    useEffect(() => {
        const verifyCookie = async () => {
            try {
                if (arole == "shopkeeper") {
                    const { data } = await axios.post(`${BASE_URL}/Verify`, {}, { withCredentials: true });
                    const { status } = data;
                    if (!status) {
                        navigate("/login", { replace: true });
                    }
                }
                const res = await axios.get(`${BASE_URL}/marketItems`, { withCredentials: true });
                setMarketItem(res.data.data);
            } catch (error) {
                console.error(error);
            }
        };

        verifyCookie();
    }, [arole]);

    const handleOnEdit = (item) => {
        navigate(`/marketItems/EditPrice/${item._id}`);
    };

    const handleOnDelete = async (item) => {
        try {
            const deleteRes = await axios.delete(`${BASE_URL}/marketItems/deleteItem/${item._id}`);
            const { success, message, id } = deleteRes.data;
            if (success) {
                handleSuccess(message);
                setMarketItem(
                    marketItem.filter((oldItem) => {
                        return oldItem._id !== id;
                    })
                );
            } else {
                handleError(message);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const filterItem = marketItem.filter((item) => {
        return item.itemName.toLowerCase().includes((search || "").toLowerCase());
    });

    const handleOnTrend = (item) => {
        navigate(`/marketItems/trendAnalyze/${item._id}`, { replace: true });
    };

    return (
        <div className="contentBody">
            {filterItem.length === 0 && (
                <div className="warningDiv">
                    <i className="fa-solid fa-basket-shopping warningIcon"></i>
                    <p className="warningPara">No items found matching your search.</p>
                </div>
            )}

            <div className="itemGrid">
                {filterItem.map((item) => (
                    <div className="itemCard" key={item._id}>
                        <div className="leftSectionCard">
                            <img src={item.imageUrl} loading="lazy" alt={item.itemName} className="Img" />
                        </div>

                        <div className="centerSectionCard">
                            <h1 className="itemName">{item.itemName}</h1>
                            
                            <button className="trendBtn" onClick={() => handleOnTrend(item)}>
                                <span>Analyze Trend</span>
                                <i className="fa-solid fa-chart-line trend"></i>
                            </button>
                        </div>

                        <div className="rightSectionCard">
                            {arole === "shopkeeper" ? (
                                <div className="priceSectionShopkeeper">
                                    <p className="price">
                                        <span className="currency">₹</span>
                                        <b>{item.price}</b>
                                        <span className="unit">/Kg</span>
                                    </p>
                                    <button 
                                        className="actionBtn editBtn" 
                                        title="Edit Price" 
                                        onClick={() => handleOnEdit(item)}
                                    >
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </button>
                                </div>
                            ) : (
                                <div className="priceSection">
                                    <p className="price">
                                        <span className="currency">₹</span>
                                        <b>{item.price}</b>
                                        <span className="unit">/Kg</span>
                                    </p>
                                </div>
                            )}

                            <div className="iconSection">
                                {item.price >= item.previousPrice ? (
                                    <div className="trendBadge trendUp" title="Price Increased">
                                        <i className="fa-solid fa-arrow-trend-up"></i>
                                        <span>Up</span>
                                    </div>
                                ) : (
                                    <div className="trendBadge trendDown" title="Price Decreased">
                                        <i className="fa-solid fa-arrow-trend-down"></i>
                                        <span>Down</span>
                                    </div>
                                )}

                                {arole === "shopkeeper" && (
                                    <button 
                                        className="actionBtn deleteBtn" 
                                        title="Delete Item"
                                        onClick={() => handleOnDelete(item)}
                                    >
                                        <i className="fa-solid fa-trash-can"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MarketItem;