// src/components/ProductManager.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AddProduct from "./addproduct"; // formulaire déjà créé
import { X, Edit, Trash2 } from "lucide-react";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Récupérer tous les produits
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/products", {
        withCredentials: true,
      });
      setProducts(res.data.products);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔹 Supprimer un produit
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/products/${id}`, {
        withCredentials: true,
      });
      toast.success("Product deleted successfully!");
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete product");
    }
  };

  // 🔹 Ouvrir modal pour éditer
  const handleEdit = (product) => {
    setEditProduct(product);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestion des Produits</h1>
        <button
          onClick={() => {
            setEditProduct(null);
            setModalOpen(true);
          }}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Ajouter un produit
        </button>
      </div>

      {/* 🔹 Liste des produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="bg-white p-4 rounded-lg shadow relative">
            <img
              src={product.image?.url || "/placeholder.png"}
              alt={product.name}
              className="w-full h-40 object-cover rounded mb-3"
            />
            <h2 className="font-semibold text-lg">{product.name}</h2>
            <p className="text-gray-500">{product.category}</p>
            <p className="font-bold">${product.price}</p>
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => handleEdit(product)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 flex items-center gap-1"
              >
                <Edit size={16} /> Éditer
              </button>
              <button
                onClick={() => handleDelete(product._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 flex items-center gap-1"
              >
                <Trash2 size={16} /> Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg p-6 rounded-lg relative shadow-lg">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
            >
              <X size={24} />
            </button>

            {/* 🔹 Formulaire d'ajout ou édition */}
            <AddProduct
              editProduct={editProduct}
              onClose={() => {
                setModalOpen(false);
                fetchProducts();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
