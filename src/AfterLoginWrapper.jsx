
import { Link, Outlet } from 'react-router-dom'; 
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export default function AfterLoginWrapper(){


  const navigate = useNavigate(); 

 useEffect(() => {
    // Check if the token is present in localStorage
    const token = localStorage.getItem('token');

    if (!token) {
      // If no token found, redirect to login page
      navigate('/');
    } else {
      // Optionally, you could decode and check the token's validity here
      console.log('User is logged in with token:', token);
    }
  }, [navigate]); 


    return(
        
        
<div>
      {/* Navbar with Links for navigation */}
      <nav className="navbar navbar-default">
        <div className="container-fluid">
          <div className="navbar-header">
            <a className="navbar-brand" href="#">Expense Recorder</a>
          </div>
          <ul className="nav navbar-nav">
            {/* Link to Profile */}
            <li><Link to="profile">Profile</Link></li>

            {/* Link to Expenses */}
            <li><Link to="expenses">Expenses</Link></li>

            {/* Link to Categories */}
            <li><Link to="categories">Categories</Link></li>

      
            <li><Link to="/logout">logout</Link></li> */
          </ul>
        </div>
      </nav>

        <div className="container mt-4">
        <Outlet />  {/* <-- This is where the child route components will be displayed */}
      </div>

    </div>
       

       
        
    )
}