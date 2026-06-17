import { useState, useEffect, useCallback } from 'react';
import { Item, ItemFormData, FilterOptions } from './types/Item';
import { itemApi } from './services/api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import SearchBar from './components/SearchBar';
import EditModal from './components/EditModal';

/**
 * Main App Component
 * MERN Stack CRUD Application
 * Manages the state and coordinates all child components
 */
function App() {
  // State
  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    category: 'all',
    completed: 'all',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  // Edit modal state
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (successMessage || error) {
      const timer = setTimeout(() => {
        setSuccessMessage(null);
        setError(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, error]);

  // Fetch items with filters
  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await itemApi.getAll(filters);
      setItems(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch items');
      console.error('Error fetching items:', err);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await itemApi.getCategories();
      setCategories(response.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  }, []);

  // Initial load and when filters change
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Load categories on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Create new item
  const handleCreateItem = async (itemData: ItemFormData) => {
    try {
      const response = await itemApi.create(itemData);
      setItems((prev) => [response.data, ...prev]);
      setSuccessMessage('Item created successfully!');
      
      // Refresh categories in case a new one was added
      fetchCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create item');
      throw err;
    }
  };

  // Update existing item
  const handleUpdateItem = async (id: string, itemData: Partial<ItemFormData>) => {
    try {
      const response = await itemApi.update(id, itemData);
      setItems((prev) =>
        prev.map((item) => (item._id === id ? response.data : item))
      );
      setSuccessMessage('Item updated successfully!');
      fetchCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update item');
      throw err;
    }
  };

  // Delete item with confirmation
  const handleDeleteItem = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      await itemApi.delete(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setSuccessMessage('Item deleted successfully!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete item');
    }
  };

  // Toggle item completion
  const handleToggleComplete = async (id: string) => {
    try {
      const response = await itemApi.toggleComplete(id);
      setItems((prev) =>
        prev.map((item) => (item._id === id ? response.data : item))
      );
      setSuccessMessage(
        response.data.completed ? 'Item marked as complete!' : 'Item marked as pending!'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update item');
    }
  };

  // Open edit modal
  const handleEditClick = (item: Item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  // Close edit modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  // Calculate stats
  const totalItems = items.length;
  const completedItems = items.filter((item) => item.completed).length;
  const pendingItems = totalItems - completedItems;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">MERN CRUD App</h1>
              <p className="mt-1 text-gray-600">Manage your items with ease</p>
            </div>
            <div className="flex gap-4 text-sm">
              <div className="bg-blue-50 px-4 py-2 rounded-lg">
                <span className="text-gray-600">Total: </span>
                <span className="font-bold text-blue-600">{totalItems}</span>
              </div>
              <div className="bg-green-50 px-4 py-2 rounded-lg">
                <span className="text-gray-600">Completed: </span>
                <span className="font-bold text-green-600">{completedItems}</span>
              </div>
              <div className="bg-orange-50 px-4 py-2 rounded-lg">
                <span className="text-gray-600">Pending: </span>
                <span className="font-bold text-orange-600">{pendingItems}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alert Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 animate-fadeIn">
            <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 animate-fadeIn">
            <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="text-green-700">{successMessage}</p>
          </div>
        )}

        {/* Create Form Section */}
        <section className="mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Item
            </h2>
            <ItemForm onSubmit={handleCreateItem} />
          </div>
        </section>

        {/* Search & Filter Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Your Items
            </h2>
            <button
              onClick={fetchItems}
              disabled={isLoading}
              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
              title="Refresh"
            >
              <svg className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>

          <SearchBar
            filters={filters}
            categories={categories}
            onFilterChange={setFilters}
          />

          <ItemList
            items={items}
            onEdit={handleEditClick}
            onDelete={handleDeleteItem}
            onToggle={handleToggleComplete}
            isLoading={isLoading}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Built with React, Express, Node.js & MongoDB (MERN Stack)
          </p>
        </div>
      </footer>

      {/* Edit Modal */}
      <EditModal
        item={editingItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleUpdateItem}
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;
