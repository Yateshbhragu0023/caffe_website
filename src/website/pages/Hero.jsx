import React from 'react'
import { motion } from "framer-motion";
import { FaCoffee } from "react-icons/fa";
import heroBG from "../../assets/IMG/hero.jpg"

export default function Hero() {
    return (
        <>
            <section className="relative py-10 md:py-24 mt-14 flex items-center justify-start bg-[#1E120C] overflow-hidden">
                {/* Background Image */}
                <img
                    src={heroBG} // replace with your image path
                    alt="Barista pouring coffee"
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                />

                {/* Overlay for darker tone */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1E120C]/95 via-[#1E120C]/70 to-transparent"></div>

                {/* Hero Content */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-left space-y-7 px-6 md:px-20 max-w-xl"
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-[#F7F3EE] leading-tight mb-4">
                        Brewed to <br />
                        <span className="text-[#C69C6D]">Perfection,</span>
                    </h1>

                    <p className="text-[#D8C9B0] text-base md:text-lg mb-8 leading-relaxed">
                        Discover the perfect balance between aroma and art — handcrafted coffees that inspire every sip.
                    </p>
                    
                        <button className="bg-[#C69C6D] text-[#1E120C] px-8 py-3 rounded-full font-semibold hover:bg-[#E0B67C] transition flex items-center gap-2">
                            <FaCoffee className="text-lg" />
                            Order Coffee
                        </button>
                   
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="  bg-[#C69C6D] w-20 h-20 rounded-full flex items-center justify-center shadow-xl"
                    >
                        <FaCoffee className="text-3xl text-[#1E120C]" />
                    </motion.div>
                </motion.div>

                {/* Floating Coffee Logo Circle */}
            </section>
        </>
    )
}
