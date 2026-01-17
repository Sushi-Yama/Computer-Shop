import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { FaLock, FaCreditCard, FaPaypal, FaApple, FaCheckCircle, FaSpinner, FaTelegram } from 'react-icons/fa';
import { sendToTelegram } from '../utils/TelegramBot';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [saveInfo, setSaveInfo] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [telegramStatus, setTelegramStatus] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });
  
  const { clearCart, cartItems, getCartTotal } = useCart();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 29.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Format order for Telegram
  const formatOrderForTelegram = (order) => {
    const items = cartItems.map(item => 
      `   • ${item.name} (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const cardInfo = paymentMethod === 'credit-card' ? 
      `Card: **** **** **** ${formData.cardNumber.slice(-4)}\n` +
      `Expiry: ${formData.expiryDate}\n` +
      `Name: ${formData.cardName}\n` : '';
    
    return `🎉 <b>NEW ORDER COMPLETED!</b>\n\n` +
      `📋 <b>Order Details:</b>\n` +
      `Order ID: ${order.id}\n` +
      `Date: ${new Date(order.date).toLocaleString()}\n\n` +
      `👤 <b>Customer Information:</b>\n` +
      `Name: ${order.customer.name}\n` +
      `Email: ${order.customer.email}\n` +
      `Phone: ${order.customer.phone || 'Not provided'}\n\n` +
      `📍 <b>Shipping Address:</b>\n` +
      `${order.shipping.address}\n` +
      `${order.shipping.city}, ${order.shipping.state} ${order.shipping.postalCode}\n` +
      `${order.shipping.country}\n\n` +
      `🛒 <b>Order Items:</b>\n${items}\n\n` +
      `💳 <b>Payment Details:</b>\n` +
      `Method: ${order.payment.method}\n` +
      `${cardInfo}` +
      `Amount: $${order.payment.amount.toFixed(2)}\n` +
      `Status: ${order.payment.status}\n\n` +
      `💰 <b>Order Summary:</b>\n` +
      `Subtotal: $${subtotal.toFixed(2)}\n` +
      `Shipping: ${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}\n` +
      `Tax: $${tax.toFixed(2)}\n` +
      `Total: $${total.toFixed(2)}\n\n` +
      `⏰ Order Time: ${new Date().toLocaleString()}`;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validate form
  const validateForm = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'address', 'city', 'state', 'postalCode'];
    
    for (let field of requiredFields) {
      if (!formData[field]?.trim()) {
        alert(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return false;
    }

    // Credit card validation
    if (paymentMethod === 'credit-card') {
      if (!formData.cardNumber?.trim() || formData.cardNumber.replace(/\s/g, '').length < 16) {
        alert('Please enter a valid 16-digit card number');
        return false;
      }
      if (!formData.expiryDate?.trim()) {
        alert('Please enter card expiry date (MM/YY)');
        return false;
      }
      if (!formData.cvv?.trim() || formData.cvv.length < 3) {
        alert('Please enter valid CVV');
        return false;
      }
      if (!formData.cardName?.trim()) {
        alert('Please enter name on card');
        return false;
      }
    }

    return true;
  };

  // Process payment (simulated)
  const processPayment = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const success = Math.random() > 0.1;
        resolve(success);
      }, 1500);
    });
  };

  // Handle complete order
  const handleCompleteOrder = async () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    setTelegramStatus('');

    try {
      // Process payment
      const paymentSuccess = await processPayment();
      
      if (!paymentSuccess) {
        alert('Payment failed. Please try again or use a different payment method.');
        setIsProcessing(false);
        return;
      }

      // Create order object
      const order = {
        id: `ORD-${Date.now()}`,
        date: new Date().toISOString(),
        items: cartItems,
        shipping: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
          country: formData.country
        },
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone
        },
        payment: {
          method: paymentMethod,
          amount: total,
          status: 'completed'
        },
        total: total
      };

      console.log('📦 Order created:', order);

      // Send order to Telegram
      setTelegramStatus('Sending order details to Telegram...');
      const telegramMessage = formatOrderForTelegram(order);
      console.log('📨 Telegram Message:', telegramMessage);
      
      const telegramSuccess = await sendToTelegram(telegramMessage);
      
      if (telegramSuccess) {
        setTelegramStatus('✅ Order details sent to Telegram successfully!');
      } else {
        setTelegramStatus('⚠️ Order completed but Telegram notification failed');
      }
      
      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      localStorage.setItem('orders', JSON.stringify([...existingOrders, order]));
      
      // Clear cart
      clearCart();
      
      // Show success
      setOrderCompleted(true);
      
      // Redirect to success page after delay
      setTimeout(() => {
        navigate(`/order-confirmation/${order.id}`);
      }, 3000);

    } catch (error) {
      console.error('❌ Order processing error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Format credit card input
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  // Handle card number input
  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData({
      ...formData,
      cardNumber: formatted
    });
  };

  if (orderCompleted) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <FaCheckCircle className="text-8xl text-green-500 mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">Order Successful!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Thank you for your purchase. {telegramStatus}
        </p>
        <div className="animate-pulse">
          <p className="text-gray-500">Redirecting to order confirmation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 heading-font">Checkout</h1>
      <p className="text-gray-600 mb-8">Complete your purchase</p>

      {/* Telegram Status */}
      {telegramStatus && (
        <div className={`mb-6 p-4 rounded-lg ${telegramStatus.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
          <div className="flex items-center">
            <FaTelegram className="mr-3" />
            {telegramStatus}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Forms */}
        <div className="lg:col-span-2">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-6">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                name="firstName"
                placeholder="First Name *" 
                value={formData.firstName}
                onChange={handleInputChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input 
                type="text" 
                name="lastName"
                placeholder="Last Name *" 
                value={formData.lastName}
                onChange={handleInputChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input 
                type="email" 
                name="email"
                placeholder="Email Address *" 
                value={formData.email}
                onChange={handleInputChange}
                className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input 
                type="tel" 
                name="phone"
                placeholder="Phone Number" 
                value={formData.phone}
                onChange={handleInputChange}
                className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-6">Shipping Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                name="address"
                placeholder="Address *" 
                value={formData.address}
                onChange={handleInputChange}
                className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input 
                type="text" 
                name="city"
                placeholder="City *" 
                value={formData.city}
                onChange={handleInputChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input 
                type="text" 
                name="state"
                placeholder="State/Province *" 
                value={formData.state}
                onChange={handleInputChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input 
                type="text" 
                name="postalCode"
                placeholder="Postal Code *" 
                value={formData.postalCode}
                onChange={handleInputChange}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <select 
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="md:col-span-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
            <label className="flex items-center mt-4">
              <input 
                type="checkbox" 
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                className="mr-2"
              />
              Save this information for next time
            </label>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold mb-6">Payment Method</h2>
            
            <div className="space-y-4 mb-6">
              <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                paymentMethod === 'credit-card' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}>
                <input 
                  type="radio" 
                  name="payment" 
                  checked={paymentMethod === 'credit-card'}
                  onChange={() => setPaymentMethod('credit-card')}
                  className="mr-4"
                />
                <FaCreditCard className="text-2xl mr-4" />
                <div>
                  <p className="font-semibold">Credit/Debit Card</p>
                  <p className="text-sm text-gray-600">Pay with your card</p>
                </div>
              </label>

              <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                paymentMethod === 'paypal' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}>
                <input 
                  type="radio" 
                  name="payment" 
                  checked={paymentMethod === 'paypal'}
                  onChange={() => setPaymentMethod('paypal')}
                  className="mr-4"
                />
                <FaPaypal className="text-2xl mr-4 text-blue-500" />
                <div>
                  <p className="font-semibold">PayPal</p>
                  <p className="text-sm text-gray-600">Pay with your PayPal account</p>
                </div>
              </label>

              <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                paymentMethod === 'apple-pay' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}>
                <input 
                  type="radio" 
                  name="payment" 
                  checked={paymentMethod === 'apple-pay'}
                  onChange={() => setPaymentMethod('apple-pay')}
                  className="mr-4"
                />
                <FaApple className="text-2xl mr-4" />
                <div>
                  <p className="font-semibold">Apple Pay</p>
                  <p className="text-sm text-gray-600">Pay with Apple Pay</p>
                </div>
              </label>
            </div>

            {/* Card Details */}
            {paymentMethod === 'credit-card' && (
              <div className="space-y-4">
                <input 
                  type="text" 
                  name="cardNumber"
                  placeholder="Card Number *" 
                  value={formData.cardNumber}
                  onChange={handleCardNumberChange}
                  maxLength="19"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    name="expiryDate"
                    placeholder="MM/YY *" 
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <input 
                    type="text" 
                    name="cvv"
                    placeholder="CVC *" 
                    value={formData.cvv}
                    onChange={handleInputChange}
                    maxLength="4"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <input 
                  type="text" 
                  name="cardName"
                  placeholder="Name on Card *" 
                  value={formData.cardName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Order Summary */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            
            {/* Order Items */}
            <div className="space-y-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="text-green-600">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Secure Checkout */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <FaLock className="text-green-600 mr-2" />
                <span className="font-semibold">Secure Checkout</span>
              </div>
              <p className="text-sm text-center text-gray-600">
                Your payment information is encrypted and secure
              </p>
            </div>

            {/* Complete Order Button */}
            <button 
              onClick={handleCompleteOrder}
              disabled={isProcessing}
              className={`w-full mt-6 ${isProcessing ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} text-white font-bold py-4 rounded-lg flex items-center justify-center transition ${!isProcessing && 'hover:shadow-lg'} disabled:opacity-70`}
            >
              {isProcessing ? (
                <>
                  <FaSpinner className="animate-spin mr-3" />
                  Processing & Sending to Telegram...
                </>
              ) : (
                <>
                  <FaTelegram className="mr-3" />
                  Complete Order & Send to Telegram
                </>
              )}
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              By completing your order, you agree to our Terms of Service
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;