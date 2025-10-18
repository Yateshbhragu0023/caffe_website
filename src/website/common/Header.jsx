import React, { useState } from 'react'
import { HiBars3 } from "react-icons/hi2";
import { RxCross1 } from "react-icons/rx";
import { Link } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";

export default function Header() {


    const [menu, setMenu] = useState(false)

    const menubar = [
        {
            id: 1,
            name: 'Home ',
            to: "#"
        },
        {
            id: 2,
            name: 'About ',
            to: "#about"
        },
        {
            id: 3,
            name: 'Coffe',
            to: "#coffe"
        },
        {
            id: 4,
            name: 'Chefs',
            to: "#chef"
        },
        {
            id: 5,
            name: 'Contact',
            to: "#contact"
        }

    ]

    return (
        <div className=' bg-gray-50 py-4 w-full shadow-lg fixed top-0 z-[999]'>
            <div className=' relative md:w-[88%] sm:w-[90%] w-[95%] mx-auto flex justify-between items-center'>
                <div>
                    <a href="#">
                        <span className='text-[#2C1810] text-4xl font-serif'>Coffe</span>
                    </a>
                </div>
                <div>
                    <div className='hidden md:block'>
                        <ul className='flex justify-between gap-9 text-[17px] place-items-center'>
                            {
                                menubar.map(
                                    (data, i) => {
                                        return (
                                            <a href={data.to} key={data.id}>
                                                <li className='text-black/80 font-semibold hover:text-[#2C1810] hover:border-b-2  border-[#2C1810]'>{data.name}</li>
                                            </a>
                                        )
                                    }
                                )
                            }

                            <li>
                                <Link to={'/contact'}>
                                    <FaSearch size={20} className='hover:text-[#2C1810]' />
                                </Link>
                            </li>

                        </ul>
                    </div>
                </div>

                <div className='text-[#AB854F] md:hidden block'>
                    {
                        menu == false
                            ?
                            <HiBars3 size={28} onClick={() => setMenu(!menu)} />
                            :
                            <RxCross1 size={20} onClick={() => setMenu(!menu)} />
                    }
                </div>

            </div>
            {/* side menu */}
            <div className={`absolute top-[64px] right-0 ${menu ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}  w-[200px] h-screen  p-6 pt-10 bg-white transition-all duration-150`}>
                <ul className='space-y-2'>
                    <li>
                        Home
                    </li>
                    <li>
                        Home
                    </li>
                    <li>
                        Home
                    </li>
                    <li>
                        Home
                    </li>
                </ul>

            </div>
        </div>
    )
}

