import React from 'react'
import { motion } from "framer-motion";
import { FaStar, FaClock, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
import chef1 from "../../assets/IMG/c1.png"
import chef2 from "../../assets/IMG/c2.png"
import chef3 from "../../assets/IMG/c.png"
import chef4 from "../../assets/IMG/c3.png"

export default function Reviews() {

  const testimonials = [
    {
      id: 1,
      name: "Sophia Carter",
      role: "Coffee Enthusiast",
      text: "Absolutely loved the caramel latte! The aroma, the ambiance — everything felt like a cozy retreat from the city rush.",
      rating: 5,
      image: chef1, // replace with your image path
    },
    {
      id: 2,
      name: "Michael Brown",
      role: "Regular Customer",
      text: "The best coffee in town. Their beans are top-notch, and the staff always greet you with a smile.",
      rating: 4,
      image: chef2,
    },
    {
      id: 3,
      name: "Emily Johnson",
      role: "Designer & Coffee Lover",
      text: "I just can’t start my day without a cappuccino from this café. It’s perfection in every sip!",
      rating: 5,
      image: chef3,
    },
  ];

  const teamMembers = [
    {
      name: "Rahul Sharma",
      role: "Head Barista",
      image:
       chef1,
    },
    {
      name: "Sneha Kapoor",
      role: "Pastry Chef",
      image:
        chef2,
    },
    {
      name: "Aarav Mehta",
      role: "Coffee Specialist",
      image:
        chef3,
    },
    {
      name: "Priya Verma",
      role: "Customer Experience Manager",
      image:
       chef4,
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);


  return (
    <>
      <section className="py-16 bg-[#F8F4F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-10">
          {/* LEFT SECTION (Heading + Testimonial Slider) */}
          <div className="md:col-span-2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-[#C69C6D] font-semibold mb-2">OUR CUSTOMERS SAY</p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2B1A11] mb-8">
                What People Are <span className="text-[#C69C6D]">Saying</span>
              </h2>
            </motion.div>

            {/* Testimonial Slider */}
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-center gap-6 bg-white p-6 rounded-2xl shadow-md"
            >
              {/* Image */}
              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-[#C69C6D]"
              />

              {/* Text Content */}
              <div>
                <h3 className="text-xl font-semibold text-[#2B1A11]">{testimonials[current].name}</h3>
                <p className="text-sm text-[#7A6453] mb-2">{testimonials[current].role}</p>
                <p className="text-[#4B3A2E] mb-3">{testimonials[current].text}</p>

                {/* Rating */}
                <div className="flex text-[#C69C6D] mb-4">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={prevSlide}
                    className="bg-[#C69C6D] text-white px-3 py-2 rounded-full hover:bg-[#b58957] transition"
                  >
                    ‹
                  </button>
                  <button
                    onClick={nextSlide}
                    className="bg-[#C69C6D] text-white px-3 py-2 rounded-full hover:bg-[#b58957] transition"
                  >
                    ›
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SECTION (Shop Details) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-[#5c3d2e] text-[#F8F4F0] p-8 rounded-2xl shadow-lg flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-[#C69C6D] mb-6">Visit Our Café</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <FaClock className="text-[#C69C6D] text-xl mt-1" />
                <div>
                  <h4 className="font-semibold">Opening Hours</h4>
                  <p>Mon - Sat: 8:00 AM - 10:00 PM</p>
                  <p>Sunday: 9:00 AM - 8:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-[#C69C6D] text-xl mt-1" />
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p>12 Brew Street, Dholpur, Rajasthan</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaPhoneAlt className="text-[#C69C6D] text-xl mt-1" />
                <div>
                  <h4 className="font-semibold">Contact</h4>
                  <p>+91 98765 43210</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* team  */}

      <section className="py-16 bg-[#f7f2ec] text-[#3b2f2f]" id='team'>
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-lg text-[#c19a6b] uppercase tracking-wider font-semibold">
              Meet Our Baristas
            </h3>
            <h2 className="text-4xl font-bold text-[#3b2f2f] mt-2">
              The Heart Behind Every Brew
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Our skilled and passionate team crafts every cup with love and precision.
              Get to know the people who make your coffee experience special.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 text-center">
                  <h4 className="text-xl font-semibold text-[#3b2f2f]">
                    {member.name}
                  </h4>
                  <p className="text-[#c19a6b] mt-1 text-sm font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
