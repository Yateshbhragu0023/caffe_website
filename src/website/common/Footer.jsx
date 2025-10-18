import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#2C1810] text-[#E6D5C3] pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">Brew Haven Café</h2>
            <p className="text-sm leading-6 text-[#d1bfa9]">
              Where every cup tells a story. Enjoy handcrafted coffee, fresh pastries, and warm conversations in a cozy ambiance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#D4A373] transition">Home</a></li>
              <li><a href="#" className="hover:text-[#D4A373] transition">Menu</a></li>
              <li><a href="#" className="hover:text-[#D4A373] transition">About Us</a></li>
              <li><a href="#" className="hover:text-[#D4A373] transition">Gallery</a></li>
              <li><a href="#" className="hover:text-[#D4A373] transition">Contact</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-sm">
              <li>Mon - Fri: 8:00 AM - 10:00 PM</li>
              <li>Saturday: 9:00 AM - 11:00 PM</li>
              <li>Sunday: 9:00 AM - 9:00 PM</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Join Our Newsletter</h3>
            <p className="text-sm text-[#d1bfa9] mb-3">
              Get updates on new brews, offers & café events.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-3 py-2 rounded-l-md bg-[#3E241A] placeholder-[#bfa995] text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#D4A373] text-[#2C1810] px-4 py-2 rounded-r-md font-semibold hover:bg-[#E6B17E] transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#3E241A] mt-10 pt-5">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#bfa995] text-center md:text-left">
              © {new Date().getFullYear()} Brew Haven Café. All Rights Reserved.
            </p>

            {/* Social Media */}
            <div className="flex gap-4 text-[#E6D5C3]">
              <a href="#" className="hover:text-[#D4A373]"><FaFacebookF /></a>
              <a href="#" className="hover:text-[#D4A373]"><FaInstagram /></a>
              <a href="#" className="hover:text-[#D4A373]"><FaTwitter /></a>
              <a href="#" className="hover:text-[#D4A373]"><FaPinterestP /></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
