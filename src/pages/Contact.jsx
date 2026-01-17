import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaTelegram } from 'react-icons/fa';
import { sendToTelegram } from '../utils/TelegramBot';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [telegramStatus, setTelegramStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTelegramStatus('');
    
    console.log('📧 Form Data:', formData);
    
    // Format message for Telegram
    const telegramMessage = `📧 <b>NEW CONTACT FORM SUBMISSION</b>\n\n` +
      `👤 <b>From:</b> ${formData.name}\n` +
      `📧 <b>Email:</b> ${formData.email}\n\n` +
      `📝 <b>Subject:</b>\n${formData.subject}\n\n` +
      `💬 <b>Message:</b>\n${formData.message}\n\n` +
      `⏰ <b>Timestamp:</b> ${new Date().toLocaleString()}\n\n` +
      `🔗 <b>Source:</b> E-commerce Store Contact Form`;
    
    console.log('📨 Telegram Message:', telegramMessage);
    
    try {
      // Send to Telegram
      setTelegramStatus('Sending message to Telegram...');
      const success = await sendToTelegram(telegramMessage);
      
      if (success) {
        setTelegramStatus('✅ Message sent to Telegram successfully!');
        setSubmitSuccess(true);
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
          setTelegramStatus('');
        }, 5000);
      } else {
        setTelegramStatus('❌ Failed to send message. Please try again.');
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('❌ Error sending contact form:', error);
      setTelegramStatus('❌ Error sending message. Please try again.');
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 heading-font">Contact Us</h1>
      <p className="text-gray-600 mb-12">We'd love to hear from you</p>

      {/* Success Message */}
      {submitSuccess && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6">
          <div className="flex items-center">
            <FaTelegram className="mr-2" />
            <span>Message sent successfully! We'll get back to you soon.</span>
          </div>
        </div>
      )}

      {/* Telegram Status */}
      {telegramStatus && !submitSuccess && (
        <div className={`mb-6 p-4 rounded-lg ${telegramStatus.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
          <div className="flex items-center">
            <FaTelegram className="mr-3" />
            {telegramStatus}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Information */}
        <div>
          <h2 className="text-2xl font-bold mb-8">Get in Touch</h2>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="bg-blue-100 p-4 rounded-xl mr-4">
                <FaPhone className="text-blue-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Phone</h3>
                <p className="text-gray-600">+1 (555) 123-4567</p>
                <p className="text-sm text-gray-500">Mon-Fri 9am-6pm EST</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-green-100 p-4 rounded-xl mr-4">
                <FaEnvelope className="text-green-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Email</h3>
                <p className="text-gray-600">support@techstore.com</p>
                <p className="text-sm text-gray-500">24/7 support</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-purple-100 p-4 rounded-xl mr-4">
                <FaMapMarkerAlt className="text-purple-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Location</h3>
                <p className="text-gray-600">123 Tech Street</p>
                <p className="text-gray-600">San Francisco, CA 94107</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-yellow-100 p-4 rounded-xl mr-4">
                <FaClock className="text-yellow-600 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Business Hours</h3>
                <p className="text-gray-600">Mon-Fri: 9am - 6pm</p>
                <p className="text-gray-600">Sat: 10am - 4pm</p>
                <p className="text-gray-600">Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* Telegram Info */}
          <div className="mt-12 bg-blue-50 rounded-xl p-6">
            <h3 className="font-bold mb-4 flex items-center">
              <FaTelegram className="text-blue-600 mr-2" />
              Telegram Bot Integration
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              Your messages are sent to our Telegram bot for immediate notification.
            </p>
            <p className="text-sm text-gray-600">
              Bot: <a href="https://t.me/ecommercepcbot" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">@ecommercepcbot</a>
            </p>
          </div>

          {/* Map */}
          <div className="mt-12 bg-gray-200 rounded-xl overflow-hidden">
                <div className="w-full h-64 md:h-96">  
                    <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.092738433705!2d104.89351887428167!3d11.545204944544844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31095101dc3805c7%3A0xa8d5f1c9ae3a8fa6!2sSteung%20Meanchey%20Primary%20School!5e0!3m2!1sen!2skh!4v1768621671874!5m2!1sen!2skh"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Map Location"
                    />
                </div>
            </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <p className="text-gray-600 mb-6">
              Fill out the form below and we'll get back to you as soon as possible. 
              Your message will be sent to our Telegram bot for immediate notification.
            </p>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="How can we help?"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition ${isSubmitting && 'opacity-70'} disabled:opacity-70`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Sending to Telegram...
                  </>
                ) : (
                  <>
                    <FaTelegram className="mr-3" />
                    Send Message via Telegram
                  </>
                )}
              </button>
            </form>
          </div>

          {/* FAQ Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-4">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-bold mb-2">What is your return policy?</h3>
                <p className="text-gray-600">
                  We offer a 30-day return policy for all products. Items must be in original condition with all accessories included.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-bold mb-2">Do you offer technical support?</h3>
                <p className="text-gray-600">
                  Yes! We provide 24/7 technical support for all products purchased from our store.
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-bold mb-2">How long does shipping take?</h3>
                <p className="text-gray-600">
                  Standard shipping takes 3-5 business days. Express shipping is available for next-day delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;