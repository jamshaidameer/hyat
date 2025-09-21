"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const userGrowth = [
  { name: "Mon", users: 40 },
  { name: "Tue", users: 75 },
  { name: "Wed", users: 120 },
  { name: "Thu", users: 90 },
  { name: "Fri", users: 140 },
  { name: "Sat", users: 110 },
  { name: "Sun", users: 160 },
];

const revenueData = [
  { name: "Jan", revenue: 4000 },
  { name: "Feb", revenue: 3500 },
  { name: "Mar", revenue: 5200 },
  { name: "Apr", revenue: 6100 },
  { name: "May", revenue: 7000 },
  { name: "Jun", revenue: 8200 },
];

export default function DashboardPage() {
  const [dark, setDark] = useState(false);

  return (
    <main className={dark ? "min-h-screen flex bg-gray-900 text-white" : "min-h-screen flex bg-gray-100 text-gray-900"}>
      {/* Sidebar */}
      <aside className={dark ? "hidden md:flex flex-col w-64 bg-gray-800 shadow-lg" : "hidden md:flex flex-col w-64 bg-white shadow-lg"}>
        <div className="px-6 py-6 text-2xl font-bold text-blue-500">ProDash</div>
        <nav className="flex-1 px-4 space-y-3">
          <p className="cursor-pointer hover:bg-blue-500/20 p-2 rounded-lg">🏠 Dashboard</p>
          <p className="cursor-pointer hover:bg-blue-500/20 p-2 rounded-lg">📊 Analytics</p>
          <p className="cursor-pointer hover:bg-blue-500/20 p-2 rounded-lg">🛒 Sales</p>
          <p className="cursor-pointer hover:bg-blue-500/20 p-2 rounded-lg">👥 Users</p>
          <p className="cursor-pointer hover:bg-blue-500/20 p-2 rounded-lg">⚙️ Settings</p>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className={dark ? "bg-gray-800 shadow px-6 py-4 flex justify-between items-center" : "bg-white shadow px-6 py-4 flex justify-between items-center"}>
          <input
            type="text"
            placeholder="🔍 Search..."
            className="px-4 py-2 rounded-lg border border-gray-300 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDark(!dark)}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              {dark ? "☀️ Light" : "🌙 Dark"}
            </button>
            <span>Hello, <b>Jamshaid</b></span>
            <img src="jamshaid.jpg" alt="avatar" className="w-10 h-10 rounded-full border" />
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { title: "👥 Users", value: "24,560", color: "text-blue-500" },
              { title: "💰 Revenue", value: "$75.4k", color: "text-green-500" },
              { title: "📦 Orders", value: "1,245", color: "text-purple-500" },
              { title: "📈 Growth", value: "+23%", color: "text-yellow-500" },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className={dark ? "bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition" : "bg-white p-6 rounded-xl shadow hover:shadow-lg transition"}
              >
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className={`text-3xl font-bold mt-2 ${card.color}`}>{card.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className={dark ? "bg-gray-800 p-6 rounded-xl shadow" : "bg-white p-6 rounded-xl shadow"}
            >
              <h2 className="text-xl font-bold mb-4">📊 User Growth</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#444" : "#ddd"} />
                  <XAxis dataKey="name" stroke={dark ? "white" : "black"} />
                  <YAxis stroke={dark ? "white" : "black"} />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className={dark ? "bg-gray-800 p-6 rounded-xl shadow" : "bg-white p-6 rounded-xl shadow"}
            >
              <h2 className="text-xl font-bold mb-4">💰 Monthly Revenue</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#444" : "#ddd"} />
                  <XAxis dataKey="name" stroke={dark ? "white" : "black"} />
                  <YAxis stroke={dark ? "white" : "black"} />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Tasks + Timeline */}
          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <div className={dark ? "bg-gray-800 p-6 rounded-xl shadow" : "bg-white p-6 rounded-xl shadow"}>
              <h3 className="text-xl font-bold mb-4">📝 Tasks</h3>
              <ul className="space-y-3">
                <li>✅ Fix login bug</li>
                <li>🔄 Update dashboard UI</li>
                <li>🚀 Deploy new version</li>
              </ul>
            </div>
            <div className={dark ? "bg-gray-800 p-6 rounded-xl shadow" : "bg-white p-6 rounded-xl shadow"}>
              <h3 className="text-xl font-bold mb-4">📅 Recent Activity</h3>
              <ul className="space-y-3 border-l pl-4">
                <li>📦 New order placed (2 min ago)</li>
                <li>👤 User Sara signed up (10 min ago)</li>
                <li>💳 Payment received (30 min ago)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
