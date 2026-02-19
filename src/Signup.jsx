// import { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

// function SignUp() {
//   // State for form fields
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // Handle form submission
//   const handleSubmit = (event) => {
//     event.preventDefault(); // Prevent the page from reloading on form submission

//     // Log the values to the console (you can replace this with an API call)
//     console.log('Name:', name);
//     console.log('Email:', email);
//     console.log('Password:', password);
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
//       <div className="card p-4" style={{ width: '100%', maxWidth: '400px' }}>
//         <h2 className="text-center mb-4">Sign Up</h2>

//         <form onSubmit={handleSubmit}>
//           {/* Name Input */}
//           <div className="mb-3">
//             <label htmlFor="name" className="form-label">Name</label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="form-control"
//               required
//             />
//           </div>

//           {/* Email Input */}
//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">Email</label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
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
//               onChange={(e) => setPassword(e.target.value)}
//               className="form-control"
//               required
//             />
//           </div>

//           {/* Submit Button */}
//           <button type="submit" className="btn btn-primary w-100">Sign Up</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default SignUp;





import { useState } from 'react';
import './App.css';

function SignUp() {
 

  return (
    <div>
      <h2>Sign Up</h2>

      <form action="/submit_form" method="POST">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" required />
        <br /><br />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" required />
        <br /><br />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" name="password" required />
        <br /><br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  )}

export default SignUp;
