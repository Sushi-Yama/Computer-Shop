import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FaTrash, FaPlus, FaMinus, FaArrowLeft, FaShoppingBag, FaTelegram } from 'react-icons/fa';
import { sendToTelegram } from '../utils/TelegramBot';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const [isSending, setIsSending] = useState(false);

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 29.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Format cart items for Telegram message
  const formatCartItemsForTelegram = () => {
    return cartItems.map(item => 
      `🛒 ${item.name}\n   Quantity: ${item.quantity}\n   Price: $${item.price.toFixed(2)}\n   Total: $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n\n');
  };

  const handleProceedToCheckout = async (e) => {
    e.preventDefault();
    setIsSending(true);
    
    console.log('🛍️ Cart Items:', cartItems);
    console.log('💰 Totals - Subtotal:', subtotal, 'Shipping:', shipping, 'Tax:', tax, 'Total:', total);
    
    // Send notification to Telegram
    const telegramMessage = `🛍️ <b>User is proceeding to checkout!</b>\n\n` +
      `📦 <b>Cart Summary:</b>\n` +
      `${formatCartItemsForTelegram()}\n\n` +
      `💰 <b>Totals:</b>\n` +
      `Subtotal: $${subtotal.toFixed(2)}\n` +
      `Shipping: ${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}\n` +
      `Tax: $${tax.toFixed(2)}\n` +
      `Total: $${total.toFixed(2)}\n\n` +
      `📊 <b>Cart Stats:</b>\n` +
      `Items: ${cartItems.length}\n` +
      `Total Quantity: ${cartItems.reduce((sum, item) => sum + item.quantity, 0)}\n\n` +
      `🕒 Timestamp: ${new Date().toLocaleString()}`;
    
    console.log('📨 Telegram Message:', telegramMessage);
    
    try {
      const success = await sendToTelegram(telegramMessage);
      console.log('✅ Telegram send success:', success);
      
      if (success) {
        // Navigate to checkout after successful notification
        window.location.href = '/checkout';
      } else {
        alert('Failed to send notification. Please try again or contact support.');
      }
    } catch (error) {
      console.error('❌ Failed to send Telegram notification:', error);
      alert('Error sending notification. You can still proceed to checkout.');
      window.location.href = '/checkout';
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 heading-font">Shopping Cart</h1>
      
      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-gray-50 p-4 font-semibold border-b">
                <div className="col-span-6">Product</div>
                <div className="col-span-2">Price</div>
                <div className="col-span-2">Quantity</div>
                <div className="col-span-2">Total</div>
              </div>
              
              {cartItems.map(item => (
                <div key={item.id} className="p-4 border-b">
                  <div className="flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    {/* Product Info */}
                    <div className="col-span-6 flex items-center">
                      <img 
                        src={item.image || item.images?.[0]} 
                        alt={item.name} 
                        className="w-20 h-20 object-cover rounded-lg mr-4"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/80x80/cccccc/969696?text=No+Image';
                        }}
                      />
                      <div>
                        <h3 className="font-bold">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.category}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 text-sm flex items-center mt-2"
                        >
                          <FaTrash className="mr-1" /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-2">
                      <span className="font-bold">${item.price.toFixed(2)}</span>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-2">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          <FaMinus />
                        </button>
                        <span className="px-4 py-1">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="col-span-2">
                      <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link 
                to="/products" 
                className="inline-flex items-center text-blue-600 hover:text-blue-800"
              >
                <FaArrowLeft className="mr-2" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleProceedToCheckout}
                  disabled={isSending}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg flex items-center justify-center transition disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Sending to Telegram...
                    </>
                  ) : (
                    <>
                      <FaTelegram className="mr-3" />
                      Proceed to Checkout
                    </>
                  )}
                </button>
                
                <div className="text-center text-sm text-gray-600">
                  <p>Free shipping on orders over $500</p>
                  <p>30-day return policy</p>
                  <p>Secure checkout</p>
                </div>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-6 bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold mb-4">Have a Promo Code?</h3>
              <div className="flex">
                <input 
                  type="text" 
                  placeholder="Enter code" 
                  className="flex-grow px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none"
                />
                <button className="bg-gray-800 hover:bg-black text-white px-6 rounded-r-lg">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <FaShoppingBag className="text-gray-300 text-6xl mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Add some products to your cart</p>
          <Link 
            to="/products" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg inline-block transition"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;