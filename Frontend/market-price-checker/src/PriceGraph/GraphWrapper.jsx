import LineChart from "./LineChart";
import "../Css/GraphWrapper.css";
import { useNavigate } from "react-router-dom";

function GraphWrapper() {
    const navigate = useNavigate();
    return (
        <div className="graphPage">
            <div className="graphCard">
                <div className="graphHeader">
                    <button 
                        className="back-btn" 
                        onClick={() => navigate("/ShopkeeperWrapper", { replace: true })}
                    >
                        Back
                    </button>
                </div>
                <div className="chartContainer">
                    <LineChart />
                </div>
            </div>
        </div>
    );
}

export default GraphWrapper;