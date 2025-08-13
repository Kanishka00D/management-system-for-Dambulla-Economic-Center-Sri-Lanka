// components/WholesaleOrders.jsx
import React, { useEffect, useState } from 'react';
import instance from '../../utilities/axios';
import dayjs from 'dayjs';
import { Link } from 'react-router';

const WholesaleOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = JSON.parse(localStorage.getItem('user'))?.token;
      try {
        const res = await instance.get('/api/wholesale/wholesale-order');
        setOrders(res.data);
      } catch (err) {
        console.error('Error fetching orders:', err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className='p-4'>
      <h1 className='text-xl font-bold mb-4'>Wholesale Orders</h1>

      <div className='overflow-x-auto'>
        <table className='table w-full table-zebra'>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Weight (kg)</th>
              <th>Total Price</th>
              <th>Wholeseller</th>
              <th>Transporter</th>
              <th>Time Slot</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order.product.name}</td>
                <td>{order.product.category}</td>
                <td>{order.weight}</td>
                <td>{order.totalPrice}</td>
                <td>{order.wholeseller?.name}</td>
                <td>
                  {order.useOwnTransport
                    ? 'Own Transport'
                    : order.transporter?.name || 'Not assigned'}
                </td>
                <td>
                  {`${dayjs(order.startTime).format(
                    'DD MMMM YYYY, hh:mm A'
                  )} - ${dayjs(order.endTime).format('hh:mm A')}`}
                </td>
                <td>{order.status || 'Pending'}</td>
                <td>
                  <Link
                    to={
                      order.status === 'pending'
                        ? `/set-delivery/${order._id}`
                        : '#'
                    }
                    className={`btn btn-sm btn-outline ${
                      order.status !== 'pending' ? 'btn-disabled' : ''
                    }`}
                    onClick={(e) => {
                      if (order.status !== 'pending') {
                        e.preventDefault(); // prevent navigation
                      }
                    }}
                  >
                    Set Delivery
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WholesaleOrders;
