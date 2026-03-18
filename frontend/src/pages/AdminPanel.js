import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./../css/AdminPanel.css";
import "./../css/Orders.css";
import { validateProductForm, hasErrors } from "../utils/validation";

export default function AdminPanel() {
  const nav = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [adminName, setAdminName] = useState("Admin");
  
  // Product Management States
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // Form States
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: ""
  });
  const [originalImage, setOriginalImage] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);

  // Fetch data on mount
  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role !== "admin") {
      alert("Access Denied! Admins only.");
      nav("/admin-login");
      return;
    }

    const adminData = JSON.parse(localStorage.getItem("loggedAdmin"));
    if (adminData?.name) setAdminName(adminData.name);
    
    fetchData();
  }, [nav]);

  // Fetch all data from APIs
  const fetchData = async () => {
    setLoading(true);
    try {
      const productsRes = await API.get("/products");
      setProducts(productsRes.data || []);
      
      try {
        const ordersRes = await API.get("/orders");
        setOrders(ordersRes.data || []);
      } catch (err) {
        console.log("Orders endpoint might not be available");
      }
      
      setError("");
    } catch (err) {
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  // Handle form input change
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: "" });
    }
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Add or update product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    
    // Validate form - for edits, image is optional
    const errors = {};
    
    const nameError = formData.name?.trim() ? "" : "Product name is required";
    if (nameError) errors.name = nameError;
    
    const descError = formData.description?.trim() ? "" : "Description is required";
    if (descError) errors.description = descError;
    
    const priceError = formData.price && formData.price > 0 ? "" : "Price must be greater than 0";
    if (priceError) errors.price = priceError;
    
    // Only require image for new products, not for edits
    if (!editingId && !formData.image) {
      errors.image = "Image is required for new products";
    }
    
    if (hasErrors(errors)) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);
    try {
      const dataToSend = {
        name: formData.name,
        description: formData.description,
        price: formData.price
      };
      
      // Include image if it exists (either new base64 or original URL)
      if (formData.image) {
        dataToSend.image = formData.image;
      }

      if (editingId) {
        await API.put(`/products/${editingId}`, dataToSend);
        setSuccess("✅ Product updated successfully!");
        setEditingId(null);
      } else {
        await API.post("/products", dataToSend);
        setSuccess("✅ Product added successfully!");
      }
      
      setFormData({ name: "", description: "", price: "", image: "" });
      setOriginalImage(null);
      setShowAddForm(false);
      fetchData();
      
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error("Save error:", err);
      setError(err.response?.data?.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setLoading(true);
      try {
        await API.delete(`/products/${id}`);
        setSuccess("✅ Product deleted successfully!");
        fetchData();
        setTimeout(() => setSuccess(""), 3000);
      } catch (err) {
        setError("Failed to delete product");
      } finally {
        setLoading(false);
      }
    }
  };

  // Edit product
  const handleEditProduct = (product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image
    });
    setOriginalImage(product.image);
    setEditingId(product._id);
    setShowAddForm(true);
  };

  // Cancel form
  const handleCancelForm = () => {
    setShowAddForm(false);
    setEditingId(null);
    setFormData({ name: "", description: "", price: "", image: "" });
    setOriginalImage(null);
    setFormErrors({});
  };

  // Update order status
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    try {
      await API.put(`/orders/${orderId}/status`, { orderStatus: newStatus });
      setSuccess("✅ Order status updated successfully!");
      fetchData();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Failed to update order status");
      setTimeout(() => setError(""), 3000);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("loggedAdmin");
    alert("Logged out successfully!");
    nav("/admin-login");
  };

  // Statistics
  const stats = {
    totalProducts: products.length,
    totalOrders: orders.length,
    totalRevenue: orders.reduce((sum, order) => sum + (order.isPaid ? (order.totalPrice || 0) : 0), 0),
    paidOrders: orders.filter(order => order.isPaid).length,
    pendingOrders: orders.filter(order => !order.isPaid).length
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2 className="admin-logo">🍦 IceHub Admin</h2>
        <ul className="admin-menu">
          <li
            className={activeTab === "dashboard" ? "active" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            📊 Dashboard
          </li>
          <li
            className={activeTab === "products" ? "active" : ""}
            onClick={() => setActiveTab("products")}
          >
            🍧 Products
          </li>
          <li
            className={activeTab === "orders" ? "active" : ""}
            onClick={() => setActiveTab("orders")}
          >
            📦 Orders
          </li>
        </ul>
      </aside>

      {/* Right Side (Navbar + Content) */}
      <div className="admin-right">
        {/* Navbar */}
        <header className="admin-navbar">
          <div className="navbar-left">
            <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
          </div>
          <div className="navbar-right">
            <span className="admin-name">👋 {adminName}</span>
            <button className="icon-btn">🔔</button>
            <button className="icon-btn">⚙️</button>
            <button className="logout-btn" onClick={logout}>Logout</button>
          </div>
        </header>

        {/* Messages */}
        {success && <div className="success-alert">{success}</div>}
        {error && <div className="error-alert">{error}</div>}

        {/* Main Content */}
        <main className="admin-main">
          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <div className="admin-section">
              <h2>Dashboard Overview 📊</h2>
              <p>Welcome to IceHub Admin Dashboard. Here's your business summary:</p>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">🍧</div>
                  <h3>Products</h3>
                  <p className="stat-number">{stats.totalProducts}</p>
                  <p className="stat-subtitle">Active Products</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📦</div>
                  <h3>Total Orders</h3>
                  <p className="stat-number">{stats.totalOrders}</p>
                  <p className="stat-subtitle">All Orders</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">✅</div>
                  <h3>Paid Orders</h3>
                  <p className="stat-number">{stats.paidOrders}</p>
                  <p className="stat-subtitle">Confirmed</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⏳</div>
                  <h3>Pending Orders</h3>
                  <p className="stat-number">{stats.pendingOrders}</p>
                  <p className="stat-subtitle">Awaiting Payment</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <h3>Total Revenue</h3>
                  <p className="stat-number" style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff6b81' }}>₹{stats.totalRevenue.toFixed(2)}</p>
                  <p className="stat-subtitle">From {stats.paidOrders} paid orders</p>
                </div>
              </div>
            </div>
          )}

          {/* Products Management */}
          {activeTab === "products" && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Manage Products 🍧</h2>
                <button 
                  className="add-btn"
                  onClick={() => setShowAddForm(!showAddForm)}
                >
                  {showAddForm ? "Cancel" : "+ Add New Product"}
                </button>
              </div>

              {/* Add/Edit Product Form */}
              {showAddForm && (
                <div className="product-form-container">
                  <h3>{editingId ? "Edit Product" : "Add New Product"}</h3>
                  <form onSubmit={handleSaveProduct} className="product-form">
                    <div className="form-group">
                      <label>Product Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="Enter product name"
                        className={formErrors.name ? "input-error" : ""}
                      />
                      {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label>Description *</label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleFormChange}
                        placeholder="Enter product description"
                        rows="4"
                        className={formErrors.description ? "input-error" : ""}
                      />
                      {formErrors.description && <span className="error-text">{formErrors.description}</span>}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Price (₹) *</label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleFormChange}
                          placeholder="Enter price"
                          className={formErrors.price ? "input-error" : ""}
                        />
                        {formErrors.price && <span className="error-text">{formErrors.price}</span>}
                      </div>

                      <div className="form-group">
                        <label>Product Image *</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className={formErrors.image && !formData.image ? "input-error" : ""}
                        />
                        {formErrors.image && !formData.image && <span className="error-text">{formErrors.image}</span>}
                      </div>
                    </div>

                    {formData.image && (
                      <div className="image-preview">
                        <img src={typeof formData.image === 'string' && formData.image.startsWith('data:') ? formData.image : formData.image} alt="Preview" />
                      </div>
                    )}

                    <div className="form-buttons">
                      <button type="submit" className="btn-save" disabled={loading}>
                        {loading ? "Saving..." : editingId ? "Update Product" : "Add Product"}
                      </button>
                      <button type="button" className="btn-cancel" onClick={handleCancelForm}>
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products Table */}
              <div className="products-table-container">
                {loading ? (
                  <p>Loading...</p>
                ) : products.length === 0 ? (
                  <p className="empty-message">No products found. Add your first product!</p>
                ) : (
                  <table className="products-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product._id}>
                          <td className="img-cell">
                            <img 
                              src={product.image} 
                              alt={product.name}
                              onClick={() => setViewingProduct(product)}
                              style={{ cursor: 'pointer' }}
                              title="Click to view full photo"
                            />
                          </td>
                          <td>{product.name}</td>
                          <td className="desc-cell">{product.description?.substring(0, 50)}...</td>
                          <td>₹{product.price.toFixed(2)}</td>
                          <td>
                            <button
                              className="btn-edit"
                              onClick={() => handleEditProduct(product)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => handleDeleteProduct(product._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* Orders Management */}
          {activeTab === "orders" && (
            <div className="admin-section">
              <h2>📦 Orders Management</h2>
              {orders.length === 0 ? (
                <p className="empty-message">No orders found yet.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="orders-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order._id}>
                          <td><span className="order-id">{order._id?.substring(0, 8)}...</span></td>
                          <td>
                            <div style={{ fontSize: '12px' }}>
                              <div><strong>{order.userId?.name || 'N/A'}</strong></div>
                              <div style={{ color: '#999' }}>{order.userId?.email || 'N/A'}</div>
                            </div>
                          </td>
                          <td>
                            <div style={{ fontSize: '12px' }}>
                              {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}
                            </div>
                          </td>
                          <td style={{ fontWeight: 'bold' }}>₹{order.totalPrice?.toFixed(2) || 0}</td>
                          <td>
                            <span className={`payment-status paid-${order.isPaid}`}>
                              {order.isPaid ? '✅ Paid' : '⏳ Pending'}
                            </span>
                          </td>
                          <td>
                            <span className={`order-status status-${order.orderStatus || 'pending'}`}>
                              {(order.orderStatus || 'pending').toUpperCase()}
                            </span>
                          </td>
                          <td style={{ fontSize: '12px' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>
                            <div className="order-actions">
                              <button 
                                onClick={() => setSelectedOrder(order)}
                                className="order-btn view-btn"
                              >
                                View
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Order Detail Modal */}
          {selectedOrder && (
            <div className="order-detail-modal" onClick={() => setSelectedOrder(null)}>
              <div className="order-detail-content" onClick={(e) => e.stopPropagation()}>
                <span className="close-btn" onClick={() => setSelectedOrder(null)}>&times;</span>
                
                <h3>📋 Order Details</h3>
                
                <div className="order-detail-section">
                  <h4>Order Information</h4>
                  <div className="detail-row">
                    <span className="detail-label">Order ID:</span>
                    <span className="detail-value">{selectedOrder._id}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Customer:</span>
                    <span className="detail-value">
                      <div>{selectedOrder.userId?.name || 'N/A'}</div>
                      <div style={{ fontSize: '12px', color: '#999' }}>{selectedOrder.userId?.email || 'N/A'}</div>
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Order Date:</span>
                    <span className="detail-value">{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div className="order-detail-section">
                  <h4>Order Status</h4>
                  <div className="detail-row" style={{ alignItems: 'center' }}>
                    <span className="detail-label">Current Status:</span>
                    <select 
                      className="status-select"
                      value={selectedOrder.orderStatus || 'pending'}
                      onChange={(e) => setSelectedOrder({ ...selectedOrder, orderStatus: e.target.value })}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button 
                      className="update-status-btn"
                      onClick={() => handleUpdateOrderStatus(selectedOrder._id, selectedOrder.orderStatus)}
                      disabled={updatingOrderId === selectedOrder._id}
                    >
                      {updatingOrderId === selectedOrder._id ? 'Updating...' : 'Update'}
                    </button>
                  </div>
                </div>

                <div className="order-detail-section">
                  <h4>Items Ordered</h4>
                  <div className="items-grid">
                    {selectedOrder.items?.map((item, idx) => (
                      <div className="item-card" key={idx}>
                        {item.image && (
                          <img src={item.image} alt={item.name} className="item-image" />
                        )}
                        <div className="item-details">
                          <div className="item-name">{item.name}</div>
                          <div className="item-qty-price">
                            Qty: {item.qty} × ₹{item.price}
                          </div>
                          <div className="item-qty-price" style={{ fontWeight: 'bold', marginTop: '5px' }}>
                            Subtotal: ₹{(item.qty * item.price).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="order-detail-section">
                  <h4>Shipping Address</h4>
                  <div className="detail-row">
                    <span className="detail-label">Address:</span>
                    <span className="detail-value">{selectedOrder.shippingAddress?.line1 || 'N/A'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Country:</span>
                    <span className="detail-value">{selectedOrder.shippingAddress?.country || 'India'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{selectedOrder.phone || 'N/A'}</span>
                  </div>
                </div>

                <div className="order-detail-section">
                  <h4>Payment Information</h4>
                  <div className="detail-row">
                    <span className="detail-label">Payment Method:</span>
                    <span className="detail-value">{selectedOrder.paymentMethod || 'Not specified'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Payment Status:</span>
                    <span className={`payment-status paid-${selectedOrder.isPaid}`}>
                      {selectedOrder.isPaid ? '✅ Paid' : '⏳ Pending'}
                    </span>
                  </div>
                  {selectedOrder.paidAt && (
                    <div className="detail-row">
                      <span className="detail-label">Paid On:</span>
                      <span className="detail-value">{new Date(selectedOrder.paidAt).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="detail-row" style={{ marginTop: '15px', borderTop: '1px solid #f0f0f0', paddingTop: '15px' }}>
                    <span className="detail-label" style={{ fontSize: '16px', fontWeight: 'bold' }}>Total Amount:</span>
                    <span className="detail-value" style={{ fontSize: '18px', fontWeight: 'bold', color: '#4CAF50' }}>
                      ₹{selectedOrder.totalPrice?.toFixed(2) || 0}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

        {/* Product Detail Modal */}
        {viewingProduct && (
          <div className="product-modal-overlay" onClick={() => setViewingProduct(null)}>
            <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
              <button 
                className="modal-close-btn"
                onClick={() => setViewingProduct(null)}
              >
                ✕
              </button>
              
              <div className="product-modal-body">
                <div className="product-modal-image">
                  <img src={viewingProduct.image} alt={viewingProduct.name} />
                </div>
                
                <div className="product-modal-info">
                  <h2>{viewingProduct.name}</h2>
                  
                  <div className="modal-info-row">
                    <span className="modal-label">Price:</span>
                    <span className="modal-value" style={{ fontSize: '20px', fontWeight: 'bold', color: '#ff6b81' }}>₹{viewingProduct.price}</span>
                  </div>
                  
                  <div className="modal-info-row">
                    <span className="modal-label">Description:</span>
                    <span className="modal-value">{viewingProduct.description}</span>
                  </div>
                  
                  <div className="modal-info-row">
                    <span className="modal-label">Product ID:</span>
                    <span className="modal-value">{viewingProduct._id}</span>
                  </div>
                  
                  <div className="modal-actions">
                    <button 
                      className="btn-save"
                      onClick={() => {
                        handleEditProduct(viewingProduct);
                        setViewingProduct(null);
                      }}
                    >
                      Edit Product
                    </button>
                    <button 
                      className="btn-cancel"
                      onClick={() => setViewingProduct(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        </main>
      </div>
    </div>
  );
}
