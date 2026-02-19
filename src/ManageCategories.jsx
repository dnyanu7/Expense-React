// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const ManageCategories = () => {
//   // Sample categories
//   const [categories, setCategories] = useState([
//     { id: 1, name: 'Food' },
//     { id: 2, name: 'Transport' },
//     { id: 3, name: 'Entertainment' },
//   ]);

//   // Delete category function
//   const handleDeleteCategory = (id) => {
//     setCategories(categories.filter((category) => category.id !== id));
//   };

//   return (
//     <div className="container mt-5">
//       <h2>Categories</h2>
// <br /><br />
//       <div className="row">
//         {/* Categories Column */}
//         <div className="col-md-6">
//           <label><strong>Categories</strong></label>
//           <ul className="list-group">
//             {categories.map((category) => (
//               <li key={category.id} className="list-group-item">
//                 {category.name}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Actions Column */}
//         <div className="col-md-6">
//           <label><strong>Actions</strong></label>
//           <ul className="list-group">
//             {categories.map((category) => (
//               <li key={category.id} className="list-group-item">
//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => handleDeleteCategory(category.id)}
//                 >
//                   Delete
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ManageCategories;


import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import baseurl from './global';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate(); // For navigation after login/logout
  const token = localStorage.getItem('token'); // Assuming token is saved in local storage after login

  // Fetch categories from the API
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${baseurl}categories`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Send token for authentication
        },
      });
      const data = await response.json();

      if (response.ok) {
        setCategories(data); // Update the categories state with the fetched data
      } else {
        setError(data.error || 'Failed to fetch categories');
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError('An error occurred while fetching categories');
    } finally {
      setLoading(false);
    }
  };

  // Handle category deletion
  const handleDeleteCategory = async (id) => {
    try {
      const response = await fetch(`${baseurl}/categories/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (response.ok) {
        // Remove the category from the state
        setCategories(categories.filter((category) => category._id !== id));
      } else {
        setError(data.error || 'Failed to delete category');
      }
    } catch (err) {
      console.error('Error deleting category:', err);
      setError('An error occurred while deleting the category');
    }
  };

  // Fetch categories when the component mounts
  useEffect(() => {
    if (token) {
      fetchCategories(); // Fetch categories if token exists (user is logged in)
    } else {
      navigate('/login'); // Redirect to login page if not logged in
    }
  }, [token, navigate]);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manage Categories</h2>

      {/* Error handling */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Loading Spinner */}
      {loading && <div>Loading categories...</div>}

      {/* Categories and Actions Row */}
      <div className="row">
        {/* Categories Column */}
        <div className="col-md-6">
          <label className="fw-bold">Categories</label>
          <ul className="list-group">
            {/* Render categories with delete action */}
            {categories.length > 0 ? (
              categories.map((category) => (
                <li key={category._id} className="list-group-item d-flex justify-content-between align-items-center">
                  {/* Category Name */}
                  {category.title}

                  {/* Delete Button */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteCategory(category._id)} // Use category._id for deletion
                  >
                    Delete
                  </button>
                </li>
              ))
            ) : (
              <li className="list-group-item">No categories found</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;

