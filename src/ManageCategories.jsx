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


import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ManageCategories = () => {
  // Sample categories
  const [categories, setCategories] = useState([
    { id: 1, name: 'Food' },
    { id: 2, name: 'Transport' },
    { id: 3, name: 'Entertainment' },
  ]);

  // Delete category function
  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((category) => category.id !== id));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manage Categories</h2>
      
      {/* Categories and Actions Row */}
      <div className="row">
        {/* Categories Column */}
        <div className="col-md-6">
          <label className="fw-bold">Categories</label>
          <ul className="list-group">
            {categories.map((category) => (
              <li key={category.id} className="list-group-item">
                {category.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions Column */}
        <div className="col-md-6">
          <label className="fw-bold">Actions</label>
          <ul className="list-group">
            {categories.map((category) => (
              <li key={category.id} className="list-group-item d-flex justify-content-between align-items-center">
                {/* Action (Delete button) */}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteCategory(category.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;
