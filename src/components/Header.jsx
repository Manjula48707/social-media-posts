import React from "react";
import { NavLink, Link } from "react-router-dom";
import UserIcon from "./icons/UserIcon";
import HomeIcon from "./icons/HomeIcon";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import LinkClass from "./NavLinkStyles";


function Header() {
  return (
    <div className="sticky top-0 z-40 bg-white/60 backdrop-blur-md ">
      <nav className="h-10 px-2 my-2 flex items-center font-semibold w-[90%] mx-auto ">
        <div className="flex-1 flex justify-start items-center">
          <Link to="/" className=" flex items-start space-x-2 " >
            < UserIcon className="inline w-6 h-7 text-black-500" />
            <span className="text-xl">Social Feed</span></Link>

        </div>
        <div className="flex-1 flex justify-end items-center space-x-10 ">
          <NavLink to="/" className={(props) => `${LinkClass(props)} flex items-center gap-3 `} >
            <HomeIcon />Feed</NavLink>
          <NavLink to="/users" className={(props) => `${LinkClass(props)} flex items-center gap-3 `}>
            <UserIcon className=" h-4 w-4" />
            Users
          </NavLink>
          <NavLink to="/newpost" className={(props) => `${LinkClass(props)} flex items-center gap-3`}><FontAwesomeIcon icon={faPenToSquare} /> New Post</NavLink>
          <NavLink to="/newuser" className={(props) => `${LinkClass(props)} flex items-center gap-3`}><FontAwesomeIcon icon={faUserPlus} /> <span> New User </span></NavLink>
        </div>
      </nav >



      <hr className="w-full border-gray-300 mx-*" />
    </div>
  )
}

export default Header;