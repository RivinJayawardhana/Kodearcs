'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageCircle, Video } from 'lucide-react';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Drop us a line anytime',
    value: 'hello@kodearcs.com',
    action: 'mailto:hello@kodearcs.com',
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Mon-Fri 9am-6pm PST',
    value: '+1 (555) 123-4567',
    action: 'tel:+15551234567',
  },
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'Chat with our team',
    value: 'Start Chat',
    action: '#',
  },
  {
    icon: Video,
    title: 'Video Call',
    description: 'Schedule a meeting',
    value: 'Book Meeting',
    action: 'https://calendly.com/kodearcs',
  },
];

const officeInfo = [
  {
    icon: MapPin,
    title: 'San Francisco Office',
    address: '123 Tech Street, Suite 100\nSan Francisco, CA 94102',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    address: 'Monday - Friday: 9:00 AM - 6:00 PM PST\nWeekends: By appointment only',
  },
];

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="space-y-8"
    >
      {/* Contact Methods */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in touch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <motion.a
                key={method.title}
                href={method.action}
                target={method.action.startsWith('http') ? '_blank' : undefined}
                rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -2 }}
                className="group bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg group-hover:shadow-lg transition-shadow duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{method.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{method.description}</p>
                    <p className="text-blue-600 font-medium">{method.value}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Office Information */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Office Information</h3>
        <div className="space-y-4">
          {officeInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + (index * 0.1) }}
                className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-100 shadow-sm"
              >
                <div className="flex-shrink-0 p-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">{info.title}</h4>
                  <p className="text-gray-600 text-sm whitespace-pre-line">{info.address}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Map placeholder */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl p-8 text-center border border-blue-200"
      >
        <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h4 className="font-semibold text-gray-900 mb-2">Find Us</h4>
        <p className="text-gray-600 text-sm">
          Located in the heart of San Francisco's tech district
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          View on Map
        </motion.button>
      </motion.div>
    </motion.div>
  );
}