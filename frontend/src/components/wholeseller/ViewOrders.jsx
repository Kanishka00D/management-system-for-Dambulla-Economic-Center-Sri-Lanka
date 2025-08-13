// components/WholesaleOrders.jsx
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import instance from '../../utilities/axios';

const WholesaleOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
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
              <th>Ordered Weight (kg)</th>
              <th>Total Price</th>
              <th>Farmer</th>
              <th>From</th>
              <th>Transporter</th>
              <th>Time Slot</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.toReversed().map((order) => (
              <tr key={order._id}>
                <td>{order.product.name}</td>
                <td>{order.product.category}</td>
                <td>{order.weight}</td>
                <td>{order.totalPrice}</td>
                <td>{order.product.farmer.name}</td>
                <td>{order.delivery.startCity || 'Not set'}</td>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WholesaleOrders;
