"use client";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import MenuCard from "@/common/MenuCard";

interface IMenu {
  _id?: string;
  image: string;
  title: string;
  description: string;
  price: string;
}

export default function AdminMenuPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [menuItems, setMenuItems] = useState<IMenu[]>([]);
  const [form, setForm] = useState<IMenu>({
    image: "",
    title: "",
    description: "",
    price: "",
  });
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Fetch Menu Items
  const fetchMenu = async () => {
    try {
      const res = await fetch("/api/menu");
      const data = await res.json();
      setMenuItems(data);
    } catch (error) {
      console.error("Failed to fetch menu:", error);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  // Add or Update Menu Item
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const method = editId ? "PUT" : "POST";
    const url = editId ? `/api/menu/${editId}` : "/api/menu";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        // Try to parse error response
        let errorMessage = 'Failed to save menu item. Please try again.';
        try {
          const errorData = await res.json();
          errorMessage = errorData.error || errorMessage;
        } catch (parseError) {
          errorMessage = `Server error: ${res.status} ${res.statusText}`;
        }
        setMessage({ type: 'error', text: errorMessage });
        return;
      }

      const data = await res.json();
      setMessage({ type: 'success', text: editId ? 'Menu item updated successfully!' : 'Menu item added successfully!' });
      setForm({ image: "", title: "", description: "", price: "" });
      setEditId(null);
      fetchMenu();
      // Clear message after 3 seconds
      setTimeout(() => setMessage(null), 3000);
    } catch (error: any) {
      console.error("Failed to save menu item:", error);
      const errorMessage = error.message || 'Network error. Please check your connection and try again.';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  // Delete Menu Item
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return;
    
    try {
      const res = await fetch(`/api/menu/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchMenu();
      }
    } catch (error) {
      console.error("Failed to delete menu item:", error);
    }
  };

  // Edit Menu Item
  const handleEdit = (item: IMenu) => {
    setForm(item);
    setEditId(item._id!);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cancel Edit
  const handleCancel = () => {
    setForm({ image: "", title: "", description: "", price: "" });
    setEditId(null);
  };

  // Show loading while checking authentication
  if (status === "loading") {
    return (
      <div className="bg-dark min-h-screen flex items-center justify-center">
        <div className="text-light text-xl">Loading...</div>
      </div>
    );
  }

  // Don't render if not authenticated (will redirect)
  if (status === "unauthenticated") {
    return null;
  }

  return (
    <div className="bg-dark min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-light">
            🍔 Manage Menu
          </h1>
          {session && (
            <div className="flex items-center gap-4">
              <span className="text-light">Welcome, {session.user?.name || session.user?.email}</span>
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Add/Edit Form */}
        <div className="max-w-2xl mx-auto mb-12 bg-dark-secondary p-8 rounded-lg">
          <h2 className="text-2xl font-semibold text-light mb-6">
            {editId ? "Edit Menu Item" : "Add New Menu Item"}
          </h2>
          
          {/* Success/Error Message */}
          {message && (
            <div
              className={`mb-4 p-4 rounded-lg ${
                message.type === 'success'
                  ? 'bg-green-600 text-white'
                  : 'bg-red-600 text-white'
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-light mb-2">Image URL</label>
              <input
                type="text"
                placeholder="https://example.com/image.jpg"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full p-3 bg-dark border border-gray-700 rounded-lg text-light focus:outline-none focus:ring-2 focus:ring-blue-500"
                
              />
            </div>
            <div>
              <label className="block text-light mb-2">Title</label>
              <input
                type="text"
                placeholder="e.g., Classic Cheeseburger"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full p-3 bg-dark border border-gray-700 rounded-lg text-light focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-light mb-2">Description</label>
              <textarea
                placeholder="Describe the menu item..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full p-3 bg-dark border border-gray-700 rounded-lg text-light focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                required
              />
            </div>
            <div>
              <label className="block text-light mb-2">Price</label>
              <input
                type="text"
                placeholder="e.g., $8.99"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full p-3 bg-dark border border-gray-700 rounded-lg text-light focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : editId ? "Update Menu Item" : "Add Menu Item"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-3 rounded-lg font-semibold bg-gray-700 text-light hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Display Menu Items */}
        <div>
          <h2 className="text-2xl font-semibold text-light mb-6 text-center">
            Current Menu Items ({menuItems.length})
          </h2>
          {menuItems.length === 0 ? (
            <p className="text-center text-light-secondary py-12">
              No menu items yet. Add your first item above!
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-dark-secondary rounded-lg overflow-hidden shadow-lg"
                >
                  <MenuCard
                    image={item.image}
                    title={item.title}
                    description={item.description}
                    price={item.price}
                  />
                  <div className="p-4 flex gap-3">
                    <button
                      onClick={() => handleEdit(item)}
                      className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id!)}
                      className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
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
    </div>
  );
}

