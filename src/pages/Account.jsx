import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaMapMarkerAlt, FaPhone, FaSave, FaShoppingBag, FaHeart, FaCog, FaSignOutAlt, FaCamera, FaUpload } from 'react-icons/fa';

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userData, setUserData] = useState({
    name: 'July',
    email: 'july@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, San Cambodia, CA 94107',
    password: '',
    newPassword: '',
    confirmPassword: '',
    profileImage: 'img/pic/susu.jpg'
  });

  const [orders, setOrders] = useState([
    { 
      id: 'ORD-001', 
      date: '2024-01-15', 
      total: 1499.99, 
      status: 'Delivered', 
      items: 1,
      productImage: 'https://i.pinimg.com/736x/8e/ac/a1/8eaca1ef2738d561d5ed666923497a87.jpg',
      productName: 'Gaming PC Pro'
    },
    { 
      id: 'ORD-002', 
      date: '2024-01-10', 
      total: 299.99, 
      status: 'Processing', 
      items: 2,
      productImage: 'https://i.pinimg.com/736x/9d/de/30/9dde3043fda465de58ea76c4909e4c3b.jpg',
      productName: 'Mechanical Keyboard'
    },
    { 
      id: 'ORD-003', 
      date: '2024-01-05', 
      total: 899.99, 
      status: 'Shipped', 
      items: 1,
      productImage: 'https://i.pinimg.com/736x/63/43/19/634319715341a65492e5b82fed7d2dec.jpg',
      productName: 'Budget Gaming PC'
    }
  ]);

  const [wishlist, setWishlist] = useState([
    { 
      id: 1, 
      name: 'Gaming Monitor 27"', 
      price: 399.99, 
      image: 'https://i.pinimg.com/736x/9c/a5/4d/9ca54da636b1cc1c98988bee4cf87cc4.jpg',
      category: 'Monitors',
      rating: 4.5,
      reviews: 203
    },
    { 
      id: 2, 
      name: 'Wireless Gaming Mouse', 
      price: 89.99, 
      image: 'https://i.pinimg.com/1200x/21/57/16/2157162233562257517f0871d37275c9.jpg',
      category: 'Accessories',
      rating: 4.7,
      reviews: 423
    },
    { 
      id: 3, 
      name: 'UltraWide Monitor 34"', 
      price: 699.99, 
      image: 'https://i.pinimg.com/1200x/1c/98/ae/1c98ae757b4759212e19730d0a837136.jpg',
      category: 'Monitors',
      rating: 4.8,
      reviews: 167
    }
  ]);

  const [profileImage, setProfileImage] = useState(userData.profileImage);
  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };

  // Handle profile image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check if file is an image
    if (!file.type.match('image.*')) {
      alert('Please select an image file');
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImage(event.target.result);
        setUserData({
          ...userData,
          profileImage: event.target.result
        });
        setIsUploading(false);
        alert('Profile picture updated successfully!');
      };
      reader.readAsDataURL(file);
    }, 1500);
  };

  // Handle remove profile image
  const handleRemoveProfileImage = () => {
    setProfileImage('');
    setUserData({
      ...userData,
      profileImage: ''
    });
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    console.log('Saving profile:', userData);
    alert('Profile updated successfully!');
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    console.log('Changing password');
    alert('Password changed successfully!');
    setUserData({
      ...userData,
      password: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
    alert('Item removed from wishlist');
  };

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: <FaUser /> },
    { id: 'orders', label: 'Orders', icon: <FaShoppingBag /> },
    { id: 'wishlist', label: 'Wishlist', icon: <FaHeart /> },
    { id: 'password', label: 'Security', icon: <FaLock /> },
    { id: 'address', label: 'Address', icon: <FaMapMarkerAlt /> },
    { id: 'settings', label: 'Settings', icon: <FaCog /> }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 heading-font">My Account</h1>
      <p className="text-gray-600 mb-8">Manage your account settings and preferences</p>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
            <div className="text-center mb-6">
              {/* Profile Image Upload Section */}
              <div className="relative group mx-auto mb-4 w-24 h-24">
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt={userData.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <FaUser className="text-4xl text-white" />
                  </div>
                )}
                
                {/* Upload Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <label className="cursor-pointer">
                    <div className="flex flex-col items-center">
                      <FaCamera className="text-white text-xl mb-1" />
                      <span className="text-white text-xs">Change</span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="profileImageInput"
                    />
                  </label>
                </div>
                
                {/* Uploading Indicator */}
                {isUploading && (
                  <div className="absolute inset-0 bg-black bg-opacity-70 rounded-full flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                )}
              </div>

              {/* Upload Controls */}
              <div className="flex justify-center space-x-2 mb-4">
                <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded-full transition flex items-center">
                  <FaUpload className="mr-1" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                {profileImage && (
                  <button
                    onClick={handleRemoveProfileImage}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-full transition"
                  >
                    Remove
                  </button>
                )}
              </div>

              <h3 className="font-bold text-xl">{userData.name}</h3>
              <p className="text-gray-600">{userData.email}</p>
              <div className="mt-2 text-sm text-gray-500">
                Member since 2022
              </div>
            </div>

            <nav className="space-y-1">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center transition ${
                    activeTab === item.id 
                      ? 'bg-blue-600 text-white' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </button>
              ))}
              
              <button className="w-full text-left px-4 py-3 rounded-lg flex items-center text-red-600 hover:bg-red-50 transition mt-4">
                <FaSignOutAlt className="mr-3" />
                Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaUser className="mr-3" />
                Profile Information
              </h2>
              <form onSubmit={handleSaveProfile}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={userData.name}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={userData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <FaPhone className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg flex items-center transition"
                >
                  <FaSave className="mr-3" />
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaShoppingBag className="mr-3" />
                Order History
              </h2>
              {orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map(order => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                      <div className="flex flex-col md:flex-row gap-4 mb-4">
                        <div className="flex-shrink-0">
                          <img 
                            src={order.productImage} 
                            alt={order.productName}
                            className="w-24 h-24 object-cover rounded-lg"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/96/cccccc/969696?text=No+Image';
                            }}
                          />
                        </div>
                        <div className="flex-grow">
                          <div className="flex flex-col md:flex-row md:items-center justify-between">
                            <div>
                              <h3 className="font-bold text-lg">Order #{order.id}</h3>
                              <p className="text-gray-600">{order.productName}</p>
                              <p className="text-gray-600 text-sm">Placed on {order.date}</p>
                            </div>
                            <div className="mt-2 md:mt-0">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center mt-4">
                            <div>
                              <p className="text-gray-600">{order.items} item{order.items > 1 ? 's' : ''}</p>
                              <p className="text-xl font-bold">${order.total.toFixed(2)}</p>
                            </div>
                            <div className="space-x-4">
                              <button className="text-blue-600 hover:text-blue-800 font-medium">
                                View Details
                              </button>
                              <button className="text-gray-600 hover:text-gray-800 font-medium">
                                Track Order
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FaShoppingBag className="text-gray-300 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">No orders yet</h3>
                  <p className="text-gray-600 mb-6">Start shopping to see your orders here</p>
                  <a 
                    href="/products" 
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg inline-block transition"
                  >
                    Start Shopping
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaHeart className="mr-3" />
                My Wishlist
              </h2>
              {wishlist.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlist.map(item => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300">
                      <div className="relative">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-48 object-cover rounded-lg mb-3"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300/cccccc/969696?text=No+Image';
                          }}
                        />
                        <button 
                          onClick={() => removeFromWishlist(item.id)}
                          className="absolute top-2 right-2 bg-white hover:bg-red-500 text-red-500 hover:text-white p-2 rounded-full transition-colors shadow-lg"
                          title="Remove from wishlist"
                        >
                          <FaHeart className="w-4 h-4" />
                        </button>
                        <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded">
                          {item.category}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1 truncate">{item.name}</h3>
                        <div className="flex items-center mb-2">
                          <div className="flex text-yellow-400 mr-2">
                            {[...Array(5)].map((_, i) => (
                              <svg 
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">
                            {item.rating} ({item.reviews})
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="text-2xl font-bold text-blue-600">${item.price.toFixed(2)}</p>
                          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FaHeart className="text-gray-300 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Your wishlist is empty</h3>
                  <p className="text-gray-600 mb-6">Save items you like to your wishlist</p>
                  <a 
                    href="/products" 
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg inline-block transition"
                  >
                    Browse Products
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Password/Security Tab */}
          {activeTab === 'password' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaLock className="mr-3" />
                Security Settings
              </h2>
              <form onSubmit={handleSavePassword}>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <FaLock className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="password"
                        name="password"
                        value={userData.password}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <FaLock className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="password"
                        name="newPassword"
                        value={userData.newPassword}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <FaLock className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="password"
                        name="confirmPassword"
                        value={userData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg flex items-center transition"
                >
                  <FaSave className="mr-3" />
                  Update Password
                </button>
              </form>
            </div>
          )}

          {/* Address Tab */}
          {activeTab === 'address' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaMapMarkerAlt className="mr-3" />
                Shipping Address
              </h2>
              <form>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      name="address"
                      value={userData.address}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="San Francisco"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="California"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="94107"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg flex items-center transition"
                >
                  <FaSave className="mr-3" />
                  Save Address
                </button>
              </form>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <FaCog className="mr-3" />
                Account Settings
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-4">Profile Picture</h3>
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 rounded-full overflow-hidden">
                      <img 
                        src={profileImage || 'https://via.placeholder.com/80/cccccc/969696?text=User'} 
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center transition">
                        <FaUpload className="mr-2" />
                        Change Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-sm text-gray-500 mt-2">JPG, GIF or PNG. Max size 5MB.</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-4">Email Preferences</h3>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" defaultChecked />
                      <span>Product updates and announcements</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" defaultChecked />
                      <span>Special offers and promotions</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Newsletter subscription</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-4">Privacy Settings</h3>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" defaultChecked />
                      <span>Show my profile to other users</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>Allow personalized recommendations</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-4">Danger Zone</h3>
                  <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                    <h4 className="font-bold text-red-700 mb-2">Delete Account</h4>
                    <p className="text-red-600 text-sm mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition">
                      Delete Account
                    </button>
                  </div>
                </div>

                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition">
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;