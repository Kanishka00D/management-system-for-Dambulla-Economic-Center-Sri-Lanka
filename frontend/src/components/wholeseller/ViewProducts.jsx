import React, { useEffect, useState } from 'react';
import instance from '../../utilities/axios';
import { Link } from 'react-router';
import dayjs from 'dayjs';

const ViewProducts = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await instance.get('api/products');
      setProducts(res.data);
    } catch (err) {
      alert('Error fetching products');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className='p-6 max-w-4xl mx-auto'>
      <h2 className='text-xl font-semibold mb-2'>View all Products</h2>
      <div className='overflow-x-auto '>
        <table className='w-full text-left border rounded bg-base-300'>
          <thead className='bg-base-300'>
            <tr>
              <th className='p-2 border'>Name</th>
              <th className='p-2 border'>Category</th>
              <th className='p-2 border'>Available Weight (kg)</th>
              <th className='p-2 border'>Status</th>

              <th className='p-2 border'>Date</th>
              <th className='p-2 border'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod._id}>
                <td className='p-2 border'>{prod.name}</td>
                <td className='p-2 border'>{prod.category}</td>
                <td className='p-2 border'>{prod.weight}</td>
                <td className='p-2 border'>{prod.status || 'pending'}</td>
                <td className='p-2 border'>
                  {dayjs(prod.createdAt).format('DD MMMM YYYY')}
                </td>
                <td className='p-2 border space-x-2'>
                  <Link
                    to={`/wholeseller/order/${prod._id}`}
                    className='btn btn-primary'
                  >
                    Order
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan='5' className='p-4 text-center text-gray-500'>
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewProducts;
