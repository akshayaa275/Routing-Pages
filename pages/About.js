import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function About() {
  return (
    <div className='About'>
        <h1>About page</h1>
        <p>This is my about page contents</p>
    
    {/* Sub Navigation for Nested Routes */}
    <nav>
        <Link to='college'>About College</Link>
        <Link to='department'>About Department</Link>
    </nav>
    <hr />
    <Outlet />
    </div>
  )
}

export default About