"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import ConfirmationModal from "../ConfirmationModal";
import Spinner from "../Spinner";

interface Category {
  _id: string;
  name: string;
  description?: string;
}

interface Tour {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  location: string;
  category: Category | string;
  images?: string[];
}

export default function TourManagement() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTour, setEditingTour] = useState<Tour | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [tourToDelete, setTourToDelete] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    location: "",
    category: "",
  });

  useEffect(() => {
    fetchTours();
    fetchCategories();
  }, []);

  const fetchTours = async () => {
    try {
      const response = await axios.get("/api/admin/tours");
      setTours(response.data);
    } catch (error) {
      console.error("Error fetching tours:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("/api/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const tourData = {
        ...formData,
        price: parseFloat(formData.price),
      };

      if (editingTour) {
        await axios.put(`/api/admin/tours/${editingTour._id}`, tourData);
      } else {
        await axios.post("/api/admin/tours", tourData);
      }

      fetchTours();
      resetForm();
    } catch (error) {
      console.error("Error saving tour:", error);
      alert("Error saving tour. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    setTourToDelete(id);
    setShowConfirmModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (tourToDelete) {
      setDeleting(true);
      try {
        await axios.delete(`/api/admin/tours/${tourToDelete}`);
        fetchTours();
      } catch (error) {
        console.error("Error deleting tour:", error);
        alert("Error deleting tour. Please try again.");
      } finally {
        setDeleting(false);
      }
    }
    setShowConfirmModal(false);
    setTourToDelete(null);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      image: "",
      location: "",
      category: "",
    });
    setEditingTour(null);
    setShowModal(false);
  };

  const openEditModal = (tour: Tour) => {
    setEditingTour(tour);
    setFormData({
      title: tour.title,
      description: tour.description,
      price: tour.price.toString(),
      image: tour.image,
      location: tour.location,
      category: typeof tour.category === 'object' ? tour.category._id : tour.category,
    });
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-64">
        <div className="text-center">
          <Spinner size="lg" className="mx-auto mb-4" />
          <p className="text-gray-600">Loading tours...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Tour Management</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          Add New Tour
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map((tour) => (
          <div key={tour._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <img
              src={tour.image}
              alt={tour.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{tour.title}</h3>
              <p className="text-gray-600 text-sm mb-2 line-clamp-2">{tour.description}</p>
              <p className="text-blue-600 font-semibold mb-2">${tour.price}</p>
              <p className="text-gray-500 text-sm mb-2">📍 {tour.location}</p>
              <p className="text-green-600 text-sm mb-4">🏷️ {typeof tour.category === 'object' && tour.category ? tour.category.name : 'No Category'}</p>
              <div className="flex space-x-2">
                <button
                  onClick={() => openEditModal(tour)}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-3 rounded text-sm transition-colors duration-200"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteClick(tour._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded text-sm transition-colors duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">
              {editingTour ? "Edit Tour" : "Add New Tour"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Tour Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 h-24"
                required
              />
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="url"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors duration-200 disabled:opacity-50 flex items-center justify-center"
                >
                  {submitting ? (
                    <div className="flex items-center space-x-2">
                      <Spinner size="sm" className="border-white border-t-transparent" />
                      <span>{editingTour ? "Updating..." : "Creating..."}</span>
                    </div>
                  ) : (
                    editingTour ? "Update" : "Create"
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={submitting}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg transition-colors duration-200 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmationModal
        isOpen={showConfirmModal}
        title="Delete Tour"
        message="Are you sure you want to delete this tour? This action cannot be undone and will affect any existing bookings."
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setShowConfirmModal(false);
          setTourToDelete(null);
        }}
        confirmText="Delete"
        type="danger"
      />
    </div>
  );
}