// export default function Profile(){

//     return(

//         <div>
//       <h2>Profile</h2>

//       <form action="/update-profile" method="POST">
//         <label htmlFor="name">Name</label>
//         <input type="text" id="name" name="name" value="Dnyanesh Shitole" required />
//         <br /><br />

//         <label htmlFor="email">Email</label>
//         <input type="email" id="email" name="email" value="dny@example.com" required />
//         <br /><br />

//         <label htmlFor="password">Password</label>
//         <input type="password" id="password" name="password" value="password123" required />
//         <br /><br />

//         <button type="submit">Update Profile</button>
//       </form>
//     </div>
//     )
// }
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

export default function Profile() {
  // State for storing profile data
  const [name, setName] = useState('Dnyanesh Shitole');
  const [email, setEmail] = useState('dny@example.com');
  const [password, setPassword] = useState('password123');

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent the page from reloading

    // Log the profile data (you can replace this with an API call to update the profile)
    console.log('Updated Name:', name);
    console.log('Updated Email:', email);
    console.log('Updated Password:', password);

    // Optionally, you can reset the form fields here after submission:
    // setName('');
    // setEmail('');
    // setPassword('');
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <div className="card p-4" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="text-center mb-4">Profile</h2>

        <form onSubmit={handleSubmit}>
          {/* Name Input */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={name} // Controlled component
              onChange={(e) => setName(e.target.value)} // Update name state on change
              className="form-control"
              required
            />
          </div>

          {/* Email Input */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email} // Controlled component
              onChange={(e) => setEmail(e.target.value)} // Update email state on change
              className="form-control"
              required
            />
          </div>

          {/* Password Input */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password} // Controlled component
              onChange={(e) => setPassword(e.target.value)} // Update password state on change
              className="form-control"
              required
            />
          </div>

          {/* Submit Button */}
          {/* <button type="submit" className="btn btn-primary w-100">Update Profile</button> */}
        </form>
      </div>
    </div>
  );
}
