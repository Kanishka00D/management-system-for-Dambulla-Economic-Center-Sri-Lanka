// components/WholesaleOrders.jsx
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import instance from '../../utilities/axios';

const TransporterDashboard = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await instance.get('/api/wholesale/wholesale-order');
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await instance.patch(
        `api/wholesale/wholesale-order/${orderId}/update-delivery-status`,
        {
          status: newStatus,
        }
      );
      alert(`Status updated to ${newStatus}`);
      fetchOrders(); // refresh orders after update
    } catch (err) {
      console.error('Error updating status:', err);
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const validStatuses = ['accepted', 'collected', 'in transit', 'delivered'];

  return (
    <div className='p-4'>
      <h1 className='text-xl font-bold mb-4'>Manage Orders</h1>

      <div className='overflow-x-auto'>
        <table className='table w-full table-zebra'>
          <thead>
            <tr>
              <th>Food</th>
              <th>Ordered Weight (kg)</th>
              <th>Farmer</th>
              <th>From</th>
              <th>Wholeseller</th>
              <th>Time Slot</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.toReversed().map((order) => (
              <tr key={order._id}>
                <td>{order.product.category}</td>
                <td>{order.weight}</td>
                <td>{order.product.farmer.name}</td>
                <td>{order.delivery.startCity || 'Not set'}</td>
                <td>{order.wholeseller.name}</td>
                <td>
                  {`${dayjs(order.startTime).format(
                    'DD MMMM YYYY, hh:mm A'
                  )} - ${dayjs(order.endTime).format('hh:mm A')}`}
                </td>

                <td>
                  <select
                    className='select select-bordered'
                    value={order.status || ''}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                  >
                    <option value='' disabled>
                      Select Status
                    </option>
                    {validStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransporterDashboard;
