 import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [designs, setDesigns] = useState([]);
  const [design, setDesign] = useState({
    name: "",
    price: "",
    category: "",
    image: ""
  });
  const [isLogged, setIsLogged] = useState(false);
  const [login, setLogin] = useState({ username: "", password: "" });

  // 🔐 LOGIN
  const handleLogin = () => {
    if (login.username === "admin" && login.password === "1234") {
      setIsLogged(true);
      fetchOrders();
      fetchDesigns();
    } else {
      alert("Wrong credentials ❌");
    }
  };

  // 📥 FETCH ORDERS
  const fetchOrders = () => {
    axios.get("http://192.168.31.137:5000/orders")
      .then(res => setOrders(res.data));
  };

  // 📥 FETCH DESIGNS
  const fetchDesigns = () => {
    axios.get("http://192.168.31.137:5000/designs")
      .then(res => setDesigns(res.data));
  };

  // ➕ ADD DESIGN
  const addDesign = () => {
    if (!design.name || !design.price || !design.category || !design.image) {
      alert("Please fill all fields!");
      return;
    }
    axios.post("http://192.168.31.137:5000/add-design", design)
      .then(() => {
        alert("Design Added 💖");
        setDesign({ name: "", price: "", category: "", image: "" });
        fetchDesigns();
      });
  };

  // 📊 CALCULATIONS
  const totalOrders = orders.length;
  const completed = orders.filter(o => o.status === "Completed").length;
  let totalEarnings = 0;
  const monthlyData = {};

  orders.forEach(order => {
    const date = order.orderDate ? new Date(order.orderDate) : new Date();
    const month = date.toLocaleString("default", { month: "short" });
    if (!monthlyData[month]) {
      monthlyData[month] = { month, orders: 0, earnings: 0 };
    }
    monthlyData[month].orders += 1;
    const price = order.price || 500;
    monthlyData[month].earnings += price;
    totalEarnings += price;
  });

  const chartData = Object.values(monthlyData);

  // 🔐 LOGIN UI
  if (!isLogged) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-pink-200 to-purple-200">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="bg-white p-8 rounded-3xl shadow-xl w-80"
        >
          <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
            👩‍🧵 Owner Login
          </h2>

          <input
            placeholder="Username"
            className="border p-3 mb-4 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400"
            onChange={(e) => setLogin({ ...login, username: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-3 mb-6 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400"
            onChange={(e) => setLogin({ ...login, password: e.target.value })}
          />

          <button
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white w-full py-3 rounded-full hover:scale-105 transition-transform duration-200"
            onClick={handleLogin}
          >
            Login
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 flex justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-6">
        <h1 className="text-2xl font-bold text-center text-pink-600 mb-6">
          👩‍🧵 Owner Dashboard
        </h1>

        {/* NAV */}
        <div className="flex justify-between bg-gray-100 p-2 rounded-full mb-6 space-x-2">
          {["orders", "add", "analytics", "manage"].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-full font-medium transition-colors ${
                tab === t
                  ? t === "orders" ? "bg-pink-500 text-white" :
                    t === "add" ? "bg-purple-500 text-white" :
                    t === "analytics" ? "bg-green-500 text-white" :
                    "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {t === "orders" ? "Orders" :
               t === "add" ? "Add Design" :
               t === "analytics" ? "Stats" :
               "Manage Designs"}
            </button>
          ))}
        </div>

        {/* ORDERS */}
        {tab === "orders" && (
          <div className="space-y-4">
            {orders.map(o => (
              <motion.div
                key={o._id}
                whileHover={{ scale: 1.02 }}
                className="bg-gray-50 p-4 rounded-2xl shadow hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-pink-600">{o.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    o.status === "Completed" ? "bg-green-200 text-green-700" : "bg-orange-200 text-orange-700"
                  }`}>{o.status}</span>
                </div>
                <p className="text-sm mt-1">📞 {o.phone}</p>
                <p className="text-xs text-gray-500">🗓 Order: {new Date(o.orderDate).toDateString()}</p>
                <p className="text-sm">📅 Delivery: {o.deliveryDate || "Not set"}</p>

                {o.status !== "Completed" && (
                  <button
                    className="mt-3 w-full bg-green-500 text-white py-2 rounded-full hover:scale-105 transition-transform duration-200"
                    onClick={() => {
                      axios.put(`http://192.168.31.137:5000/order/${o._id}`, { status: "Completed" })
                        .then(() => {
                          fetchOrders();
                          const phone = o.phone.replace(/\D/g, "");
                          const message = `Hello ${o.name} 👋\n\nYour blouse is ready 🎉\n🧵 Design: ${o.designName || "Blouse"}\n💰 Amount: ₹${o.price || 500}\n📅 Delivery Date: ${o.deliveryDate || "Today"}\n\nPlease collect your order. Thank you 💖`;
                          const url = `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
                          window.open(url, "_blank");
                        });
                    }}
                  >
                    Mark Completed & Notify 📲
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* ADD DESIGN */}
        {tab === "add" && (
          <div className="space-y-4">
            {["name","price","category"].map((field, i) => (
              <input
                key={i}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                className="border p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                onChange={(e) => setDesign({ ...design, [field]: e.target.value })}
              />
            ))}
            <input
              type="file"
              className="w-full"
              onChange={(e) => {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onloadend = () => setDesign({ ...design, image: reader.result });
                reader.readAsDataURL(file);
              }}
            />
            <button
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white w-full py-3 rounded-full hover:scale-105 transition-transform duration-200"
              onClick={addDesign}
            >
              Add Design
            </button>
          </div>
        )}

        {/* MANAGE DESIGNS */}
        {tab === "manage" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {designs.map(d => (
              <motion.div
                key={d._id}
                whileHover={{ scale: 1.03 }}
                className="bg-gray-50 rounded-2xl shadow p-3 flex flex-col"
              >
                <img src={d.image} alt={d.name} className="w-full h-48 object-cover rounded-xl mb-3" />
                <h3 className="font-semibold">{d.name}</h3>
                <p className="text-pink-500 font-medium">₹{d.price}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    className="flex-1 bg-red-500 text-white py-2 rounded-full hover:scale-105 transition-transform"
                    onClick={() => axios.delete(`http://192.168.31.137:5000/design/${d._id}`).then(fetchDesigns)}
                  >
                    Delete
                  </button>
                  <button
                    className="flex-1 bg-blue-500 text-white py-2 rounded-full hover:scale-105 transition-transform"
                    onClick={() => {
                      const newPrice = prompt("Enter new price:");
                      if (!newPrice) return;
                      axios.put(`http://192.168.31.137:5000/design/${d._id}`, { price: newPrice }).then(fetchDesigns);
                    }}
                  >
                    Update
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* ANALYTICS */}
        {tab === "analytics" && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-pink-100 p-4 rounded-2xl shadow">
                <h3 className="text-lg font-bold text-pink-600">{totalOrders}</h3>
                <p>Total Orders</p>
              </div>
              <div className="bg-green-100 p-4 rounded-2xl shadow">
                <h3 className="text-lg font-bold text-green-600">{completed}</h3>
                <p>Completed</p>
              </div>
              <div className="bg-yellow-100 p-4 rounded-2xl shadow">
                <h3 className="text-lg font-bold text-yellow-600">₹{totalEarnings}</h3>
                <p>Earnings</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow">
              <h3 className="text-center font-semibold mb-3">Monthly Earnings 💰</h3>
              {chartData.map((item,i) => (
                <div key={i} className="flex justify-between text-sm mb-1">
                  <span>{item.month}</span>
                  <span>₹{item.earnings}</span>
                </div>
              ))}
            </div>

            <div className="bg-white p-4 rounded-2xl shadow">
              <h3 className="text-center font-semibold mb-3">Orders per Month 📊</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#f43f5e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;