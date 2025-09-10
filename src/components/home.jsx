import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const links = [
    { name: "➕ Ajouter un produit", path: "/addproduct" },
    { name: "📦 Gérer les produits", path: "/manager" },
    { name: "🛒 Gérer les commandes", path: "/orders" },
    { name: "👥 Gérer les utilisateurs", path: "/users" },
    { name: "📊 Statistiques", path: "/stat" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-teal-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-teal-700 mb-4">
          🎉 Bienvenue sur le tableau de bord
        </h1>
        <p className="text-gray-600 mb-6">
          Vous êtes connecté en tant qu’<span className="font-semibold">Admin</span>.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {links.map((link, idx) => (
            <button
              key={idx}
              onClick={() => navigate(link.path)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 px-4 rounded-lg shadow-md transition duration-300"
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
