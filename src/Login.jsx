
import { useState } from 'react';
import baseurl from './global';
import {  useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Login() {

   const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

   const navigate = useNavigate();


   useEffect(() => {
    // Check if JWT is already in localStorage
    const token = localStorage.getItem('token');
    if (token) {
      // If token exists, navigate directly to the protected page (e.g., dashboard)
      navigate('/al');
    }
  }, [navigate]);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Email:", email);
  //   console.log("Password:", password);
  // };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    };

  //   try{

  //       const response = await fetch(`${baseurl}users/login`, requestOptions);
  //       const data = await response.json();
  //       console.log(data.token)
  //       localStorage.setItem('token',response.token)
  //       console.log(response.token)


  //       navigate('/al');

  // } catch (error) {
  //   console.error('Error during login:', error);
  // }

   try {
      const response = await fetch(`${baseurl}users/login`, requestOptions);
      const data = await response.json();

      if (response.ok) {
        // Successful login, store token and navigate
        localStorage.setItem('token', data.token);
        console.log('Logged in successfully!', data.token);
        navigate('/al'); // Redirect to the dashboard (or any protected page)
      } else {
        // Handle error (wrong credentials)
        setError(data.message || 'Invalid login credentials');
      }
    } catch (error) {
      console.error('Error during login:', error);
      setError('An error occurred, please try again.');
    }
  

  }
    

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <br />

        <label>Password</label>
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
 
    // <div>
    //   <h2>Login</h2>

    //   <form action="/login" method="POST">
    //     <label htmlFor="email">Email</label>
    //     <input type="email" id="email" name="email" required />
    //     <br /><br />

    //     <label htmlFor="password">Password</label>
    //     <input type="password" id="password" name="password" required />
    //     <br /><br />

    //     <button type="submit">Submit</button>
    //   </form>
    // </div>

  );

}


// import { useState } from 'react';

// export default function Login() {
//   // State for storing email and password
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // Handle form submission
//   const handleSubmit = (event) => {
//     event.preventDefault(); // Prevent page reload on form submit
//     console.log("Email:", email);
//     console.log("Password:", password);

//     // Here, you can call your login API or handle the login logic
//     // For example, sending the email and password to the server:
//     // fetch('/login', {
//     //   method: 'POST',
//     //   body: JSON.stringify({ email, password }),
//     //   headers: { 'Content-Type': 'application/json' }
//     // })
//     // .then(response => response.json())
//     // .then(data => console.log('Login Success:', data))
//     // .catch(error => console.error('Error:', error));
//   };

//   return (
//     <div>
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor="email">Email</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)} // Update email state
//             required
//           />
//         </div>
//         <br />

//         <div>
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)} // Update password state
//             required
//           />
//         </div>
//         <br />

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }


// import { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// export default function Login() {
//   // State for storing email and password
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // Handle form submission
//   const handleSubmit = (event) => {
//     event.preventDefault(); // Prevent page reload on form submit
//     console.log("Email:", email);
//     console.log("Password:", password);

//     // Example of sending data to an API (commented out for now)
//     // fetch('/login', {
//     //   method: 'POST',
//     //   body: JSON.stringify({ email, password }),
//     //   headers: { 'Content-Type': 'application/json' },
//     // })
//     // .then(response => response.json())
//     // .then(data => console.log('Login Success:', data))
//     // .catch(error => console.error('Error:', error));
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
//       <div className="card p-4" style={{ width: '100%', maxWidth: '400px' }}>
//         <h2 className="text-center mb-4">Login</h2>
//         <form onSubmit={handleSubmit}>
//           {/* Email Input */}
//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)} // Update email state
//               className="form-control"
//               required
//             />
//           </div>

//           {/* Password Input */}
//           <div className="mb-3">
//             <label htmlFor="password" className="form-label">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)} // Update password state
//               className="form-control"
//               required
//             />
//           </div>

//           {/* Submit Button */}
//           <button type="submit" className="btn btn-primary w-100">Submit</button>
//         </form>
//       </div>
//     </div>
//   );
// }
