import React, {useContext} from 'react'
import { Context } from '../Context/Context'
import { NavLink, useNavigate } from 'react-router-dom'
import NavDropdown from 'react-bootstrap/NavDropdown';
import Profile from '../Profile/Profile';

export default function Navbar() {
  let navigate =  useNavigate()
  let {  Token , setToken  } = useContext(Context)

  function signOut(){
    localStorage.removeItem("userToken");
    setToken(null)
    navigate("/login")
  }


  return (
    <>
      <nav className='p-4 d-flex align-center'>
        <div className='container'>
            <NavLink className='text-decoration-none text-white rounded-3 text-uppercase fw-bold p-2 fs-2' to='/'>Social App</NavLink>
        </div>
          <div className="d-flex justify-center list-unstyled gap-2 mb-0 pb-0 align-center">
          {  Token !==null  ? <>
          

          <NavDropdown className='text-white rounded-3 fw-bold p-2' title="Open user menu" id="basic-nav-dropdown">
            <NavDropdown.Item href="#action/3.1">Josheph</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">
              name@gmail123
            </NavDropdown.Item>
            <NavDropdown.Item href="profile" className="text-decoration-none text-black w-full hover:bg-neutral-tertiary-medium hover:text-heading rounded">
              Profile
            </NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item onClick={()=> signOut() } href="#action/3.4">
              Sign out
            </NavDropdown.Item>
          </NavDropdown>          
          </> : 
           <>

        <ul className='d-flex justify-center list-unstyled gap-2 mb-0 pb-0 align-center'>
            <li className='d-flex'><NavLink className='text-decoration-none text-white rounded-3 text-uppercase fw-bold p-2 ' to='register'>Register</NavLink></li>
            <li className='d-flex'><NavLink className='text-decoration-none text-white rounded-3 text-uppercase fw-bold p-2 ' to='login'>Login</NavLink></li>
        </ul>
        </>}
        </div>
      </nav>
    </>
  )
}