import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavTab.css'
function NavTab({ title, navLInk }) {
  return (
    <>
      <li className="nav-item">
        <NavLink
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link" } 
          to={navLInk} clas="nav-link active"
          aria-current="page"  href="#" >
          {title}
        </NavLink>
      </li>
    </>
  );
}

export default NavTab