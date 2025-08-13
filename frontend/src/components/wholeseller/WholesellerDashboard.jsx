import React from 'react';
import { useNavigate } from 'react-router';

const WholesellerDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || {};

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/wholeseller-login');
  };

  const handleProducts = () => {
    navigate('/wholeseller/all-products');
  };

  const handleOrders = () => {
    navigate('/wholeseller-orders');
  };

  return (
    <div className='min-h-screen bg-base-200 p-6'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-3xl font-bold'>
          Welcome{user.name ? `, ${user.name}` : ''} to your Dashboard
        </h1>
        <button className='btn btn-error' onClick={handleLogout}>
          {' '}
          Logout
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {/* Card 1 */}
        <div className='card bg-base-100 shadow-xl'>
          <div className='card-body'>
            <h2 className='card-title'>View Products</h2>
            <p>View products you want to sell.</p>
            <div className='card-actions justify-end'>
              <button className='btn btn-primary' onClick={handleProducts}>
                View Products
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className='card bg-base-100 shadow-xl'>
          <div className='card-body'>
            <h2 className='card-title'>View Orders</h2>
            <p>View and manage orders</p>
            <div className='card-actions justify-end'>
              <button className='btn btn-secondary' onClick={handleOrders}>
                View Orders
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WholesellerDashboard;
