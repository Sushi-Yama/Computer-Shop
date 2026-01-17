// src/utils/telegramBot.js
const token = '8417215354:AAFJ6ai4DRbWpd9uMYu_nlue5mmM6ngnvXI';
const chatId = '5900380633';

export const sendToTelegram = async (message) => {
  console.log('🟡 Starting to send message to Telegram...');
  console.log('📱 Chat ID:', chatId);
  console.log('📝 Message length:', message.length);
  
  try {
    // First, let's test if the bot is accessible
    console.log('🟡 Testing bot access...');
    const testUrl = `https://api.telegram.org/bot${token}/getMe`;
    console.log('🟡 Test URL:', testUrl);
    
    const testResponse = await fetch(testUrl);
    const testData = await testResponse.json();
    console.log('🟢 Bot test response:', testData);
    
    if (!testData.ok) {
      console.error('🔴 Bot test failed:', testData.description);
      alert(`Bot test failed: ${testData.description}. Please make sure you've started the bot at https://t.me/ecommercepcbot`);
      return false;
    }
    
    console.log('✅ Bot is accessible! Now sending message...');
    
    // Now send the actual message
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML'
      })
    });
    
    const data = await response.json();
    console.log('🟢 Full Telegram API Response:', data);
    
    if (data.ok) {
      console.log('✅ Message sent successfully to Telegram!');
      console.log('📨 Message ID:', data.result.message_id);
      console.log('👤 Chat:', data.result.chat.username || data.result.chat.first_name);
      console.log('🕒 Date:', new Date(data.result.date * 1000).toLocaleString());
      return true;
    } else {
      console.error('🔴 Error from Telegram API:', data.description);
      console.error('🔴 Error code:', data.error_code);
      
      // Provide user-friendly error messages
      let errorMessage = 'Failed to send to Telegram: ';
      switch(data.error_code) {
        case 400:
          errorMessage += 'Bad request. Check chat ID.';
          break;
        case 401:
          errorMessage += 'Invalid bot token.';
          break;
        case 403:
          errorMessage += 'Bot was blocked by the user.';
          break;
        case 404:
          errorMessage += 'Chat not found.';
          break;
        case 429:
          errorMessage += 'Too many requests.';
          break;
        default:
          errorMessage += data.description;
      }
      
      alert(errorMessage);
      return false;
    }
  } catch (error) {
    console.error('🔴 Network error sending to Telegram:', error);
    
    // Try alternative method with form data
    try {
      console.log('🟡 Trying alternative method with URL parameters...');
      
      // URL encode the message
      const encodedMessage = encodeURIComponent(message);
      const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${encodedMessage}&parse_mode=HTML`;
      
      console.log('🟡 Alternative URL:', url.substring(0, 100) + '...');
      
      const altResponse = await fetch(url);
      const altData = await altResponse.json();
      console.log('🟢 Alternative method response:', altData);
      
      return altData.ok;
    } catch (altError) {
      console.error('🔴 Alternative method also failed:', altError);
      
      // Final fallback - open Telegram directly
      const telegramUrl = `https://t.me/ecommercepcbot`;
      console.log('🟡 You can manually send message to:', telegramUrl);
      
      alert(`Cannot connect to Telegram bot. Please ensure:\n1. You've started the bot at ${telegramUrl}\n2. Your internet connection is working\n\nClick OK to open Telegram manually.`);
      window.open(telegramUrl, '_blank');
      
      return false;
    }
  }
};

// Test function to verify the bot is working
export const testTelegramBot = async () => {
  console.log('🤖 Starting Telegram bot test...');
  console.log('📋 Bot Token (first 10 chars):', token.substring(0, 10) + '...');
  console.log('👤 Chat ID:', chatId);
  console.log('🔗 Bot URL: https://t.me/ecommercepcbot');
  
  const testMessage = `🤖 <b>E-commerce Store Bot Test</b>\n\n` +
    `✅ Bot connection test successful!\n` +
    `📱 Chat ID: ${chatId}\n` +
    `👤 User: CHAN SINATSUSU 💙\n` +
    `🕒 Time: ${new Date().toLocaleString()}\n` +
    `📍 Store: TechStore E-commerce\n\n` +
    `🔗 Bot: @ecommercepcbot\n` +
    `🔧 Status: Operational`;
  
  console.log('📨 Test message:', testMessage);
  
  const result = await sendToTelegram(testMessage);
  
  if (result) {
    console.log('🎉 Telegram bot test PASSED!');
    return true;
  } else {
    console.log('❌ Telegram bot test FAILED!');
    return false;
  }
};

// Helper function to format cart data for Telegram
export const formatCartData = (cartItems, totals) => {
  let message = `🛒 <b>Cart Data</b>\n\n`;
  
  if (cartItems && cartItems.length > 0) {
    message += `<b>Items (${cartItems.length}):</b>\n`;
    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   Quantity: ${item.quantity}\n`;
      message += `   Price: $${item.price.toFixed(2)}\n`;
      message += `   Total: $${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
  }
  
  if (totals) {
    message += `<b>Totals:</b>\n`;
    message += `Subtotal: $${totals.subtotal?.toFixed(2) || '0.00'}\n`;
    message += `Shipping: ${totals.shipping === 0 ? 'FREE' : `$${totals.shipping?.toFixed(2) || '0.00'}`}\n`;
    message += `Tax: $${totals.tax?.toFixed(2) || '0.00'}\n`;
    message += `Total: $${totals.total?.toFixed(2) || '0.00'}\n`;
  }
  
  message += `\n🕒 ${new Date().toLocaleString()}`;
  
  return message;
};

// Helper function to format order data for Telegram
export const formatOrderData = (orderData) => {
  let message = `🎉 <b>New Order</b>\n\n`;
  
  if (orderData.customer) {
    message += `<b>Customer:</b>\n`;
    message += `Name: ${orderData.customer.name}\n`;
    message += `Email: ${orderData.customer.email}\n`;
    message += `Phone: ${orderData.customer.phone || 'Not provided'}\n\n`;
  }
  
  if (orderData.shipping) {
    message += `<b>Shipping Address:</b>\n`;
    message += `${orderData.shipping.address}\n`;
    message += `${orderData.shipping.city}, ${orderData.shipping.state} ${orderData.shipping.postalCode}\n`;
    message += `${orderData.shipping.country}\n\n`;
  }
  
  if (orderData.payment) {
    message += `<b>Payment:</b>\n`;
    message += `Method: ${orderData.payment.method}\n`;
    message += `Amount: $${orderData.payment.amount?.toFixed(2) || '0.00'}\n`;
    message += `Status: ${orderData.payment.status}\n\n`;
  }
  
  if (orderData.items && orderData.items.length > 0) {
    message += `<b>Order Items:</b>\n`;
    orderData.items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (x${item.quantity})\n`;
      message += `   Price: $${item.price.toFixed(2)}\n`;
      message += `   Item Total: $${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
  }
  
  message += `<b>Order Summary:</b>\n`;
  message += `Order ID: ${orderData.id || 'N/A'}\n`;
  message += `Date: ${new Date(orderData.date || Date.now()).toLocaleString()}\n`;
  message += `Total: $${orderData.total?.toFixed(2) || '0.00'}\n\n`;
  
  message += `📱 Sent from TechStore E-commerce`;
  
  return message;
};

// Helper function to format contact form data for Telegram
export const formatContactData = (contactData) => {
  let message = `📧 <b>Contact Form Submission</b>\n\n`;
  
  message += `<b>From:</b> ${contactData.name}\n`;
  message += `<b>Email:</b> ${contactData.email}\n\n`;
  message += `<b>Subject:</b>\n${contactData.subject}\n\n`;
  message += `<b>Message:</b>\n${contactData.message}\n\n`;
  message += `<b>Timestamp:</b> ${new Date().toLocaleString()}\n`;
  message += `<b>IP:</b> ${window.location.hostname}\n`;
  
  return message;
};