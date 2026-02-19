
import { Link, Outlet } from 'react-router-dom'; 
import baseurl from './global';

export default function BeforeLogin(){

return(
    <>
    <h1>hello</h1>
    

 <ul>
     <li><Link to="/Login">Login</Link></li>
    <li><Link to="/Signup">Signup</Link></li>

 </ul>

   <div className="container mt-4">
        <Outlet />  {/* <-- This is where the child route components will be displayed */}
      </div>

    </>
)

}