import './App.css'
import Login from './AuthPages/Login'
import Signup from './AuthPages/Signup'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ShopkeeperWrapper from './Components/ShopkeeperWrapper';
import Edit from './Components/Edit';
import AddListing from './Components/AddListing';
import { ToastContainer } from 'react-toastify';
import GraphWrapper from './PriceGraph/GraphWrapper';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/ShopkeeperWrapper" element={<ShopkeeperWrapper />} />
          <Route path="/marketItems/itemListing" element={<AddListing />} />
          <Route path="/marketItems/EditPrice/:id" element={<Edit />} />
          <Route path="/marketItems/trendAnalyze/:id" element={<GraphWrapper />} />
          
          {/* Catch-all route hamesha sabse niche hona chahiye */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer className="custom-toast-container" />
    </>
  )
}

export default App;