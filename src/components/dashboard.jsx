// src/components/Statistics.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import { toast } from "react-toastify";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const Statistics = () => {
  const [products, setProducts] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);

  // 🔹 Récupérer tous les produits
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/products", {
        withCredentials: true,
      });
      setProducts(res.data.products);

      // Calculer stats par catégorie
      const stats = {};
      res.data.products.forEach((p) => {
        if (stats[p.category]) stats[p.category] += 1;
        else stats[p.category] = 1;
      });

      const statsArray = Object.keys(stats).map((key) => ({
        category: key,
        count: stats[key],
      }));
      setCategoryStats(statsArray);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-center text-teal-700">
        📊 Statistiques des produits
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Graphique barre: nombre de produits par catégorie */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-center">Produits par catégorie</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#0088FE" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Graphique camembert: répartition des produits */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-center">Répartition par catégorie</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryStats}
                dataKey="count"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#00C49F"
                label
              >
                {categoryStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Total produits: {products.length}</h2>
      </div>
    </div>
  );
};

export default Statistics;
