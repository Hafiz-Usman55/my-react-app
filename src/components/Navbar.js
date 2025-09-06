import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='main-navbar'>
            {/* Navbar 1 - Bootstrap Brain Component */}
            <nav className="navbar navbar-expand-md bg-light bsb-navbar bsb-navbar-hover bsb-navbar-caret">
                <div className="container">
                    <a className="navbar-brand" href="index.html">
                       <Link to='/'> <img src="/images/FBlogo1.png" alt="BootstrapBrain Logo" width={90} height={70} /></Link>
                    </a>
                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
                        </svg>
                    </button>
                    <div className="offcanvas offcanvas-end" tabIndex={-1} id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
                        <div className="offcanvas-header">
                            <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
                        </div>
                        <div className="offcanvas-body">
                            <ul className="navbar-nav justify-content-end flex-grow-1">
                                <li className="nav-item">
                                    <Link className="nav-link active" aria-current="page" to="/website">Websites</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link active" to="/online-store">Online Stores</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link active dropdown-toggle" href="#!" id="accountDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Catogery</a>
                                    <ul className="dropdown-menu border-0 shadow bsb-zoomIn" aria-labelledby="accountDropdown">
                                        <li><a className="dropdown-item" href="#!">Guides</a></li>
                                        <li><a className="dropdown-item" href="#!">Theme</a></li>
                                        <li><a className="dropdown-item" href="#!">Features</a></li>
                                        <li><a className="dropdown-item" href="#!">Blog</a></li>
                                        <li><a className="dropdown-item" href="#!">App Center</a></li>
                                        <li><a className="dropdown-item" href="#!">SEO Guides</a></li>
                                        <li><a className="dropdown-item" href="#!">Help</a></li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link active" to="/pricing">Pricing</Link>
                                </li>

                                <li className="nav-item d-flex">
                                <Link to='/login'><button className="loginBtn btn nav-link active mx-3" to="/login">Login</button></Link>
                                <Link to='/register'><button className="loginBtn btn nav-link active" to="/login">SignUp</button></Link>
                                </li>

                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </div>

    )
}

export default Navbar
