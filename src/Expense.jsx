// import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const Expense = () => {
//   return (
//     <div className="container mt-5">
//       <h2>Expense Tracker</h2>

     
//       <div className="row mb-4">
//         <div className="col-md-4">
//           <label>filter</label>
//           <select className="form-control">
//             <option>All Categories</option>
//             <option>Food</option>
//             <option>Transport</option>
//             <option>Entertainment</option>
//             <option>Bills</option>
//             <option>Other</option>
//           </select>
//         </div>

//         <div className="col-md-4">
//           <label>From Date</label>
//           <input type="date" className="form-control" />
//         </div>

//         <div className="col-md-4">
//           <label>To Date</label>
//           <input type="date" className="form-control" />
//         </div>
//       </div>

//       {/* Add Expense Form
//       <div className="mb-4">
//         <div className="row">
//           <div className="col-md-4">
//             <label>Amount</label>
//             <input type="number" className="form-control" />
//           </div>

//           <div className="col-md-4">
//             <label>Description</label>
//             <input type="text" className="form-control" />
//           </div>

//           <div className="col-md-4">
//             <label>Category</label>
//             <select className="form-control">
//               <option>Food</option>
//               <option>Transport</option>
//               <option>Entertainment</option>
//               <option>Bills</option>
//               <option>Other</option>
//             </select>
//           </div>
//         </div>

//         <button className="btn btn-primary mt-3">Add Expense</button>
//       </div> */}

//       {/* Expense Cards */}
//       <div className="row">
//         <div className="col-md-4 mb-4">
//           <div className="card">
//             <div className="card-body">
//               <h5 className="card-title">Food</h5>
//               <p className="card-text">
//                 <strong>Amount:</strong> $50 <br />
//                 <strong>Description:</strong> Lunch <br />
//                 <strong>Date:</strong> 02/18/2026
//               </p>
//               <button className="btn btn-danger btn-sm">Delete</button>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-4 mb-4">
//           <div className="card">
//             <div className="card-body">
//               <h5 className="card-title">Transport</h5>
//               <p className="card-text">
//                 <strong>Amount:</strong> $30 <br />
//                 <strong>Description:</strong> Bus Fare <br />
//                 <strong>Date:</strong> 02/18/2026
//               </p>
//               <button className="btn btn-danger btn-sm">Delete</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Expense;
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Expense = () => {
  return (
    <div className="container mt-5">
      <h2>Expense Tracker</h2>

      {/* Filter Section */}
      <div className="row mb-4">
        <div className="col-md-4">
          <label>Filter</label>
          <select className="form-control">
            <option>All Categories</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Entertainment</option>
            <option>Bills</option>
            <option>Other</option>
          </select>
        </div>
<br></br>
        <div className="col-md-4">
          <label>From Date</label>
          <input type="date" className="form-control" />
        </div>

        <div className="col-md-4">
          <label>To Date</label>
          <input type="date" className="form-control" />
        </div>
      </div>

      {/* Expense Cards - Stack vertically */}
      <div className="row">
        {/* Card 1 */}
        <div className="col-12 mb-4">
          <div className="card">
            <div className="card-body d-flex justify-content-between">
              {/* Left side: Info */}
              <div>
                <h5 className="card-title">Food</h5>
                <p className="card-text">
                  <strong>Amount:</strong> $50 <br />
                  <strong>Description:</strong> Lunch <br />
                  <strong>Date:</strong> 02/18/2026
                </p>
              </div>

              {/* Right side: Edit/Delete buttons */}
              <div className="d-flex flex-column align-items-end">
                <button className="btn btn-primary btn-sm mb-2">
                  <i className="bi bi-pencil-square"></i> e
                </button>
                <button className="btn btn-danger btn-sm">
                  <i className="bi bi-trash"></i> d
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 mb-4">
          <div className="card">
            <div className="card-body d-flex justify-content-between">
              {/* Left side: Info */}
              <div>
                <h5 className="card-title">Transport</h5>
                <p className="card-text">
                  <strong>Amount:</strong> $30 <br />
                  <strong>Description:</strong> Bus Fare <br />
                  <strong>Date:</strong> 02/18/2026
                </p>
              </div>

              {/* Right side: Edit/Delete buttons */}
              <div className="d-flex flex-column align-items-end">
                <button className="btn btn-primary btn-sm mb-2">
                  <i className="bi bi-pencil-square"></i> e
                </button>
                <button className="btn btn-danger btn-sm">
                  <i className="bi bi-trash"></i> d
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-12 mb-4">
          <div className="card">
            <div className="card-body d-flex justify-content-between">
              {/* Left side: Info */}
              <div>
                <h5 className="card-title">Entertainment</h5>
                <p className="card-text">
                  <strong>Amount:</strong> $100 <br />
                  <strong>Description:</strong> Movie Night <br />
                  <strong>Date:</strong> 02/17/2026
                </p>
              </div>

              {/* Right side: Edit/Delete buttons */}
              <div className="d-flex flex-column align-items-end">
                <button className="btn btn-primary btn-sm mb-2">
                  <i className="bi bi-pencil-square"></i> e
                </button>
                <button className="btn btn-danger btn-sm">
                  <i className="bi bi-trash"></i> d
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expense;


