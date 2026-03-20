 import React, { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Dashboard from "./Dashboard";
import logo from "./assets/logo.png"; // Add your logo here

function App() {
  const [designs, setDesigns] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
    deliveryDate: ""
  });

  const [fullImage, setFullImage] = useState(null); // For full screen image

  // 🔥 Fetch Designs
  const fetchDesigns = () => {
    axios.get("http://192.168.31.137:5000/designs")
      .then(res => setDesigns(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  // ✏️ Form Handling
  const handleChange = (e) => {
    const { placeholder, value } = e.target;
    setForm(prev => ({ ...prev, [placeholder.toLowerCase()]: value }));
  };

  // 📩 Submit Order
  const submitOrder = () => {
    axios.post("http://192.168.31.137:5000/order", {
      ...form,
      designId: selected._id
    })
    .then(() => {
      alert("Order Placed 💖");
      setSelected(null);
      setForm({ name: "", phone: "", message: "", deliveryDate: "" });
    })
    .catch(err => console.log(err));
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* 🌸 CUSTOMER PAGE */}
        <Route path="/" element={
          <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 flex flex-col items-center p-4">

            {/* 🔝 HEADER */}
             {/* 🔝 HEADER */}
 <div className="shadow-md p-2 rounded-xl flex justify-center">
  <div className="flex items-center justify-between w-full max-w-6xl gap-40 md:gap-40">
    <div className="flex items-center space-x-4">
      <img
        src={require('./assets/logo.png')}
        alt="Blouse Vastra Logo"
        className="h-300 md:h-32 w-auto object-contain"
      />
    </div>

    <Link
      to="/dashboard"
      className="bg-purple-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg hover:scale-105 transition-transform"
    >
      Owner
    </Link>
  </div>

</div>

            {/* 📱 MOBILE UI */}
            <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-4">

              {/* 🔍 SEARCH */}
              <input
                type="text"
                placeholder="Search blouse..."
                className="w-full p-2 mb-3 rounded-full border shadow-sm"
                onChange={(e) => setSearch(e.target.value)}
              />

              {/* 🎯 CATEGORY FILTER */}
              <div className="flex gap-2 mb-4 justify-center flex-wrap">
                {["", "Simple", "Designer", "Aari"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1 rounded-full border ${
                      category === cat ? "bg-pink-500 text-white" : "bg-white text-gray-700"
                    }`}
                  >
                    {cat === "" ? "All" : cat}
                  </button>
                ))}
              </div>

              {/* 👗 DESIGN LIST */}
              {!selected ? (
                <div className="space-y-4">
                  {designs
                    .filter(d => 
                      d.name.toLowerCase().includes(search.toLowerCase()) &&
                      (category === "" || d.category === category)
                    )
                    .map(d => (
                      <motion.div
                        key={d._id}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gray-50 rounded-2xl p-3 shadow"
                      >
                        <img
                          src={d.image}
                          alt={d.name}
                          className="rounded-xl h-40 w-full object-cover cursor-pointer"
                          onClick={() => setFullImage(d.image)}
                        />
                        <h2 className="mt-2 font-semibold">{d.name}</h2>
                        <p className="text-pink-500 font-bold">₹{d.price}</p>
                        <button
                          className="w-full mt-2 bg-pink-500 text-white py-1 rounded-full"
                          onClick={() => setSelected(d)}
                        >
                          Order
                        </button>
                      </motion.div>
                  ))}
                </div>
              ) : (
                /* 📝 ORDER FORM */
                <div>
                  <h2 className="text-center font-bold mb-3">Order: {selected.name}</h2>
                  <input placeholder="Name" value={form.name} className="w-full p-2 mb-2 border rounded" onChange={handleChange} />
                  <input placeholder="Phone" value={form.phone} className="w-full p-2 mb-2 border rounded" onChange={handleChange} />
                  <input type="date" className="w-full p-2 mb-2 border rounded" onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })} />
                  <textarea placeholder="Message" value={form.message} className="w-full p-2 mb-2 border rounded" onChange={handleChange} />
                  
                  {/* 💳 QR PAYMENT */}
                  {selected.qr && (
                    <div className="text-center mb-3">
                      <p className="text-sm">Scan to Pay 💳</p>
                      <img src={selected.qr} alt="QR Code" className="w-24 mx-auto"/>
                    </div>
                  )}

                  <button className="w-full bg-green-500 text-white py-2 rounded-full" onClick={submitOrder}>Submit Order</button>
                  <button className="w-full mt-2 text-red-500" onClick={() => setSelected(null)}>Cancel</button>
                </div>
              )}

            </div>

            {/* 🖼 FULL SCREEN IMAGE MODAL */}
            {fullImage && (
              <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                <motion.img
                  src={fullImage}
                  alt="Full Design"
                  className="max-h-full max-w-full rounded-xl"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  onClick={() => setFullImage(null)}
                />
              </div>
            )}

          </div>
        } />

        {/* 📊 OWNER DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;