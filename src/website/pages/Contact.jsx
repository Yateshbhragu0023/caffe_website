import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {

  const handletable = (e)=>{
    e.preventDefault()
    const name = e.target.name.value ;
    const email = e.target.email.value ;
    const phone = e.target.phone.value ;
    const date = e.target.date.value ;
    const time = e.target.time.value ;
    const person = e.target.person.value ;

    if(name && email && phone && date && time && person){
      alert(`Your Table Is Booked On ${date} succesfully`)
      e.target.reset()
    }else{
      alert("Please Fill All details")
    }
  }

  return (
    <>
      <section className="bg-[#3b2f2f] text-white py-16" id='contact'>
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Info */}
          <div>
            <h3 className="text-[#c19a6b] uppercase tracking-widest font-semibold">
              Book a Table
            </h3>
            <h2 className="text-4xl font-bold mt-2 mb-4 leading-tight">
              Experience the Perfect Coffee Moments
            </h2>
            <p className="text-gray-300 mb-6">
              Whether it’s a relaxing afternoon or a business meetup, we’ve got the perfect
              space for you. Reserve your table now and enjoy our premium coffee in a cozy ambiance.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#c19a6b]" />
                <span>123 Brew Street, Coffee Town, India</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#c19a6b]" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#c19a6b]" />
                <span>info@caffebrew.com</span>
              </div>
            </div>
          </div>

          {/* Right Section - Form */}
          <div className="bg-[#f7f2ec] p-8 rounded-2xl shadow-lg text-[#3b2f2f]">
            <h3 className="text-2xl font-semibold mb-6">Reserve Your Table</h3>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handletable}>
              <input
                type="text"
                placeholder="Full Name"
                name='name'
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b] col-span-2"
              />
              <input
                type="email"
                placeholder="Email Address"
                name='email'
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                name='phone'
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
              />
              <input
                type="date"
                name='date'
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
              />
              <input
                type="time"
                name='time'
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
              />
              <select
                name='person'
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
              >
                <option value="">Guests</option>
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5+">5+ People</option>
              </select>
              <textarea
                placeholder="Special Requests"
                rows="3"
                className="p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c19a6b] col-span-2"
              ></textarea>

              <button
                type="submit"
                className="col-span-2 bg-[#A46E3F] hover:bg-[#a97d4f] text-white py-3 rounded-md transition-all font-medium"
              >
                Reserve Now
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
