import React from 'react'
import coffeimg from "../../assets/IMG/coffeimg.jpg"
import beans from "../../assets/IMG/beans.jpg"
import beans2 from "../../assets/IMG/image.png"
import { FaTwitter, FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Drinks() {

    const drinks = [
        {
            id: 1,
            name: "Espresso Masterpieces",
            description: "Experience the intense aroma and taste of freshly brewed espresso.",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&q=80",
            button: "READ OUR SECRET",
        },
        {
            id: 2,
            name: "Iced Favorites",
            description: "Cool down with our refreshing iced coffee creations.",
            image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80",
            button: "ORDER COFFEE",
        },
        {
            id: 3,
            name: "Coffee Favorites",
            description: "Blended with passion — every sip tells a story.",
            image: beans,
            button: "ORDER COFFEE",
        },
        {
            id: 4,
            name: "Organic Beans",
            description: "Sustainably sourced beans for a clean and rich flavor.",
            image: beans2,
            button: "ORDER COFFEE",
        },
    ];

    return (
        <>
            <section id='coffe' className="bg-[#f4e7d3] text-[#3b2f2f] py-20 px-6 md:px-16 relative overflow-hidden">
                {/* Offer Badge */}
                <div className="absolute top-0 left-1/4 transform -translate-x-1/2 -translate-y-1/3 bg-[#3b2f2f] text-white text-center rounded-full w-40 h-40 flex flex-col justify-center items-center shadow-lg">
                    <p className="text-sm font-medium">Get 1 Free</p>
                    <h3 className="text-lg font-bold">Croissant</h3>
                    <p className="text-xs">Today Only!</p>
                </div>

                {/* Title */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-3">Featured Drinks</h2>
                    <p className="text-gray-700 max-w-2xl mx-auto text-sm md:text-base">
                        Taste our handcrafted beverages made from the finest beans and freshest ingredients.
                        From espresso art to creamy cold brews, enjoy every delightful sip.
                    </p>
                </div>

                {/* Drinks Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {drinks.map((drink) => (
                        <div
                            key={drink.id}
                            className="bg-[#fffaf5] rounded-xl shadow-md hover:shadow-lg overflow-hidden transition"
                        >
                            <img
                                src={drink.image}
                                alt={drink.name}
                                className="w-full h-52 object-cover"
                            />
                            <div className="p-6 text-center">
                                <h3 className="font-semibold text-xl mb-2">{drink.name}</h3>
                                <p className="text-gray-600 text-sm mb-4">{drink.description}</p>
                                <button className="bg-[#b17c48] hover:bg-[#a46e3f] text-white px-5 py-2 rounded-full text-sm transition">
                                    {drink.button}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <section className="w-full bg-[#f4e7d3] py-10 px-6 md:px-16">
                <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">

                    {/* Left Images */}
                    <div className="flex-1 grid grid-cols-3 gap-4">
                        <img
                            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80"
                            alt="Cappuccino"
                            className="rounded-lg object-cover w-full h-44 sm:h-56 md:h-64"
                        />
                        <img
                            src="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&q=80"
                            alt="Iced Coffee"
                            className="rounded-lg object-cover w-full h-44 sm:h-56 md:h-64"
                        />
                        <img
                            src={coffeimg}
                            alt="Croissant"
                            className="rounded-lg object-cover w-full h-44 sm:h-56 md:h-64"
                        />
                    </div>

                    {/* Right Offer Section */}
                    <div className="flex flex-col items-start justify-center lg:ml-8 space-y-4 text-center lg:text-left flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#3b2f2f]">
                            Get 1 Croissant with any Coffee & Cocoa
                        </h2>
                        <p className="text-sm text-gray-700 max-w-md">
                            Taste fresh-baked croissants made with butter and love — paired with
                            your favorite handcrafted coffee. Limited time only!
                        </p>

                        <button className="bg-[#b17c48] hover:bg-[#a46e3f] text-white font-semibold px-8 py-3 rounded-full transition">
                            ORDER COFFEE
                        </button>
                    </div>
                </div>
            </section>

            <section className="w-full bg-[#f6efe8] py-10 px-6 md:px-16" id='about'>
                {/* Happy Hour Banner */}
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row overflow-hidden rounded-xl shadow-md bg-[#5c3d2e] text-white">

                    {/* Left Content */}
                    <div className="flex-1 p-8 flex flex-col justify-center space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold">Morning Happy Hours</h2>
                        <p className="text-sm md:text-base text-gray-200 leading-relaxed">
                            Enjoy our exclusive morning offer! Get your favorite brew at half the price
                            every morning from 7 AM to 11 AM.
                        </p>

                        <div className="flex gap-4">
                            <button className="bg-[#b17c48] hover:bg-[#a46e3f] text-white px-6 py-2 rounded-full transition">
                                View Details
                            </button>
                            <button className="bg-white hover:bg-[#f9d7b4] text-[#5c3d2e] px-6 py-2 rounded-full transition">
                                Submit Order
                            </button>
                        </div>
                    </div>

                    {/* Center Image */}
                    <div className="md:w-1/3 w-full h-52 md:h-auto">
                        <img
                            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80"
                            alt="Coffee Cup"
                            className="object-cover w-full h-full"
                        />
                    </div>

                    {/* Right Price Box */}
                    <div className="bg-[#5c3d2e] p-8 flex flex-col justify-center items-center text-center md:w-1/4">
                        <h3 className="text-xl font-semibold mb-2">Visit Us Today</h3>
                        <p className="text-4xl font-bold">$200</p>
                        <button className="mt-4 bg-white text-[#5c3d2e] px-5 py-2 rounded-full font-semibold hover:bg-[#f6efe8] transition">
                            Find More
                        </button>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="max-w-6xl mx-auto mt-10 bg-[#5c3d2e] text-white rounded-xl py-9 p-6 flex flex-col md:flex-row justify-between items-center gap-6">

                    <div className="flex items-center gap-3">
                        <FaTwitter className="text-[#F4E7D3] text-3xl" />
                        <p>Connect via Twitter</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <FaInstagram className="text-[#F4E7D3] text-3xl" />
                        <p>Follow us on Instagram</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <FaPhoneAlt className="text-[#F4E7D3] text-3xl" />
                        <p>Call us: +01 987 654 321</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <FaMapMarkerAlt className="text-[#F4E7D3] text-3xl" />
                        <p>Visit: Main Street, NY</p>
                    </div>

                    <button className="bg-[#b17c48] hover:bg-[#a46e3f] px-6 py-2 rounded-full font-semibold transition">
                        Contact
                    </button>
                </div>
            </section>
        </>
    )
}
