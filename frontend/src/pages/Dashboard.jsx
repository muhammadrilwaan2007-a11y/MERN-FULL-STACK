import { useState, useEffect } from "react";

import {
    getResources,
    createResource,
    updateResource,
    deleteResource
} from "../services/resourceApi";

function Dashboard() {

    const [resources, setResources] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        url: "",
        category: ""
    });

    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all resources
    const fetchResources = async () => {
        try {
            setLoading(true);

            const result = await getResources();

            setResources(result.data);
            setError("");

        } catch (error) {
            console.error(error);
            setError("Failed to fetch resources. Check your backend server.");
        } finally {
            setLoading(false);
        }
    };

    // Load resources when dashboard opens
    useEffect(() => {
        fetchResources();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add or update resource
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await updateResource(editId, formData);
                alert("Resource updated successfully!");
            } else {
                await createResource(formData);
                alert("Resource added successfully!");
            }

            setFormData({
                title: "",
                url: "",
                category: ""
            });

            setEditId(null);

            await fetchResources();

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // Edit resource
    const handleEdit = (resource) => {
        setFormData({
            title: resource.title,
            url: resource.url,
            category: resource.category
        });

        setEditId(resource._id);
    };

    // Delete resource
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (!confirmDelete) return;

        try {
            await deleteResource(id);

            alert("Resource deleted successfully!");

            await fetchResources();

        } catch (error) {
            console.error(error);
            alert("Failed to delete resource");
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setFormData({
            title: "",
            url: "",
            category: ""
        });

        setEditId(null);
    };

    return (
        <div className="w-full min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold mb-2">
                CodeVault Dashboard
            </h1>

            <p className="text-gray-500 mb-8">
                Save. Organize. Learn. Build.
            </p>

            {/* Add Resource Form */}
            <div className="bg-white p-6 rounded-xl shadow mb-8">

                <h2 className="text-xl font-semibold mb-4">
                    {editId ? "Update Resource" : "Add New Resource"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        name="title"
                        placeholder="Resource Title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="url"
                        name="url"
                        placeholder="Resource URL"
                        value={formData.url}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                        required
                    />

                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                        required
                    />

                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="bg-black text-white px-5 py-2 rounded-lg hover:bg-violet-700"
                        >
                            {editId ? "Update Resource" : "Add Resource"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="bg-gray-300 px-5 py-2 rounded-lg"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>
            </div>

            {/* Resources List */}
            <div className="bg-white p-6 rounded-xl shadow">

                <h2 className="text-xl font-semibold mb-5">
                    Your Resources ({resources.length})
                </h2>

                {loading ? (

                    <p>Loading resources...</p>

                ) : error ? (

                    <p className="text-red-500">{error}</p>

                ) : resources.length === 0 ? (

                    <p className="text-gray-500">
                        No resources found. Add your first resource!
                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                        {resources.map((resource) => (

                            <div
                                key={resource._id}
                                className="border rounded-xl p-5"
                            >

                                <h3 className="font-bold text-lg mb-2">
                                    {resource.title}
                                </h3>

                                <p className="text-sm text-violet-600 mb-3">
                                    Category: {resource.category}
                                </p>

                                <p className="text-gray-600 text-sm break-all">
                                    URL: {resource.url}
                                </p>

                                <div className="flex gap-3 mt-5">

                                    <button
                                        onClick={() => handleEdit(resource)}
                                        className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(resource._id)}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Dashboard;