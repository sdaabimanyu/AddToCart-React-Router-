import React from 'react'
import { Link, NavLink, Routes, Route } from "react-router"

/**
 * Header Component
 * ----------------
 * Displays app title and cart icon
 * Shows current cart item count
 */

export default function Header(props) {
    return (
        <header className='flex justify-between items-center px-4 sm:px-10 sm:p-10 bg-orange-50 shadow-2xl h-[70px]  m-[10px] rounded-lg audiowide-regular'>
            <div id="logo&name" className="text-[14px] flex items-center gap-x-3">
                <img className="h-[50px] hidden md:block" src=".\src\assets\logo1.png" alt="" />
                <h3 className=' font-bold text-[18px]'>Modal Shop</h3>
            </div>
            <div id="links" className="text-[14px]">
                <ul className="gap-x-5 flex">
                    <Link to={"/home"} className="cursor-pointer hidden md:flex ">Home</Link>
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `cursor-pointer mr-[-350px] md:mr-0  ${isActive ? "underline font-semibold" : ""}`
                        }
                    >
                        Products
                    </NavLink>
                    <Link to={"/blog"} className="cursor-pointer hidden md:flex ">Blog</Link>
                    <Link to={"/about"} className="cursor-pointer hidden md:flex ">About</Link>
                    <Link to={"/contact"} className="cursor-pointer hidden md:flex ">Contact</Link>
                </ul>
            </div>
            <Link to={"/cart"} id="cart" onClick={props.openCart} className="w-[100px] h-[50px] shadow-xl bg-black text-white rounded p-1 cursor-pointer relative hover:border-3">
                <button className='w-full h-full flex justify-center items-center gap-x-2 cursor-pointer '>
                    <h1 className='text-[20px]'>Cart</h1>
                    <i className="fa-solid fa-cart-shopping text-2xl cursor-pointer"></i>
                </button>
                <div className="w-[23px]  h-[23px] bg-black text-white rounded-full absolute border-2 border-white  top-[-10px] right-[-10px] flex justify-center items-center ">
                    <p className="text-[11px] text-center font-[30px] poppins">{props.cartCount}</p>
                </div>
            </Link>
        </header>
    )
}
