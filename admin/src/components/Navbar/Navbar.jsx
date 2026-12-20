import React from 'react'
import './Navbar.css'
import { assets } from './../../assets/assets';
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='navbar'>
        {/* <img className='logo' src={assets.logo} alt="" /> */}
        <Link to='/'><h1 className='logo'>QuickBite</h1></Link>
        <img src={assets.profile_image} alt="" className="profile" />
    </div>
  )
}

export default Navbar