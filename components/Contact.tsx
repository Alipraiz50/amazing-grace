"use client"
import React from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram } from 'lucide-react';

const ContactPage = () => {
  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    // Handle form submission
  };

    return (
        <div className="min-h-screen">
          {/* Hero Section */}
          <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto text-center">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">Get in Touch</h1>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                      Have a question or want to work together? We will love to hear from you.
                      Fill out the form below and we will get back to you as soon as possible.
                  </p>
              </div>
          </div>

          {/* Contact Section with Black Background */}
          <div className="bg-black py-12 px-4 sm:px-6 lg:px-8">
              <div className="max-w-7xl mx-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                      {/* Contact Information */}
                      <div className="bg-gray-900 rounded-2xl shadow-xl p-6 md:p-8">
                          <h2 className="text-2xl font-semibold text-green-400 mb-8">Contact Information</h2>

                          <div className="space-y-6">
                              <div className="flex items-center space-x-4">
                                  <div className="bg-green-900/30 p-3 rounded-full">
                                      <Mail className="h-6 w-6 text-green-400" />
                                  </div>
                                  <div>
                                      <p className="text-sm text-green-400">Email</p>
                                      <p className="text-gray-300">aliagnesada@yahoo.com</p>
                                  </div>
                              </div>

                              <div className="flex items-center space-x-4">
                                  <div className="bg-green-900/30 p-3 rounded-full">
                                      <Phone className="h-6 w-6 text-green-400" />
                                  </div>
                                  <div>
                                      <p className="text-sm text-green-400">Phone</p>
                                      <p className="text-gray-300">08038917081,0904778193</p>
                                  </div>
                              </div>

                              <div className="flex items-center space-x-4">
                                  <div className="bg-green-900/30 p-3 rounded-full">
                                      <MapPin className="h-6 w-6 text-green-400" />
                                  </div>
                                  <div>
                                      <p className="text-sm text-green-400">Location</p>
                                      <p className="text-gray-300">Plot 210,<br />Rock Garden City Estate,jikwoyi,Abuja</p>
                                  </div>
                              </div>
                          </div>

                          <div className="mt-12">
                              <h3 className="text-lg font-semibold text-green-400 mb-4">Follow Us</h3>
                              <div className="flex space-x-4">
                                  <a href="#" className="bg-green-900/30 p-3 rounded-full hover:bg-green-800/50 transition-colors" aria-label="WhatsApp">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="text-green-400">
                                      <path d="M20.52 3.48A11.95 11.95 0 0012.02.5C6 .5 1.08 5.42 1.08 11.44c0 2.02.56 3.92 1.6 5.6L.5 23.5l6.71-2.12c1.57.86 3.36 1.32 5.08 1.32h.01c6.02 0 10.94-4.92 10.94-10.94 0-3-1.17-5.8-3.22-7.78zM12.02 21.5c-1.47 0-2.92-.38-4.19-1.09l-.3-.17-3.99 1.26 1.27-3.9-.19-.31A8.89 8.89 0 013.13 11.44c0-4.92 4-8.92 8.89-8.92 4.92 0 8.92 4 8.92 8.92 0 4.9-4 8.9-8.92 8.9z" />
                                      <path d="M17.3 14.86c-.3-.15-1.78-.88-2.06-.98-.28-.11-.49-.15-.7.15-.2.28-.8.98-.98 1.18-.18.2-.36.22-.66.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.78-1.65-2.08-.17-.3-.02-.46.13-.61.13-.12.3-.33.45-.5.15-.17.2-.28.3-.47.1-.19.05-.36-.02-.5-.07-.14-.7-1.7-.96-2.33-.25-.6-.51-.52-.7-.53l-.6-.01c-.19 0-.5.07-.76.36-.27.29-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49 2.98 1.29 2.98.86 3.52.81.52-.05 1.68-.68 1.92-1.34.24-.66.24-1.23.17-1.36-.07-.13-.27-.2-.57-.35z" />
                                    </svg>
                                  </a>
                                  <a href="#" className="bg-green-900/30 p-3 rounded-full hover:bg-green-800/50 transition-colors">
                                      <Facebook className="h-5 w-5 text-green-400" />
                                  </a>
                                  <a href="#" className="bg-green-900/30 p-3 rounded-full hover:bg-green-800/50 transition-colors">
                                      <Instagram className="h-5 w-5 text-green-400" />
                                  </a>
                              </div>
                          </div>
                      </div>

                      {/* Contact Form */}
                      <div className="bg-gray-900 rounded-2xl shadow-xl p-4 md:p-8">
                          <h2 className="text-2xl font-semibold text-green-400 mb-8">Send us a Message</h2>

                          <form onSubmit={handleSubmit} className="space-y-6">
                              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                  <div>
                                      <label htmlFor="firstName" className="block text-sm font-medium text-green-400 mb-1">
                                          First Name
                                      </label>
                                      <input
                                          type="text"
                                          id="firstName"
                                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                          required />
                                  </div>
                                  <div>
                                      <label htmlFor="lastName" className="block text-sm font-medium text-green-400 mb-1">
                                          Last Name
                                      </label>
                                      <input
                                          type="text"
                                          id="lastName"
                                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                          required />
                                  </div>
                              </div>

                              <div>
                                  <label htmlFor="email" className="block text-sm font-medium text-green-400 mb-1">
                                      Email
                                  </label>
                                  <input
                                      type="email"
                                      id="email"
                                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                      required />
                              </div>

                              <div>
                                  <label htmlFor="subject" className="block text-sm font-medium text-green-400 mb-1">
                                      Subject
                                  </label>
                                  <input
                                      type="text"
                                      id="subject"
                                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                      required />
                              </div>

                              <div>
                                  <label htmlFor="message" className="block text-sm font-medium text-green-400 mb-1">
                                      Message
                                  </label>
                                  <textarea
                                      id="message"
                                      rows={4}
                                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                      required />
                              </div>

                              <button
                                  type="submit"
                                  className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                              >
                                  <Send className="h-5 w-5" />
                                  <span>Send Message</span>
                              </button>
                          </form>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  );
};

export default ContactPage;