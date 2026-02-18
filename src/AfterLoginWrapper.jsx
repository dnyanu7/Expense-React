
import { Link, Outlet } from 'react-router-dom'; 


export default function AfterLoginWrapper(){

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
            <li><Link to="/profile">Profile</Link></li>

            {/* Link to Expenses */}
            <li><Link to="/expenses">Expenses</Link></li>

            {/* Link to Categories */}
            <li><Link to="/categories">Categories</Link></li>

            {/* Add additional pages if needed
            <li><Link to="/page-3">Page 3</Link></li> */}
          </ul>
        </div>
      </nav>

        <div className="container mt-4">
        <Outlet />  {/* <-- This is where the child route components will be displayed */}
      </div>

    </div>
       

       
        
    )
}