import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import instance from '../../utilities/axios';

const SetDeliveryForm = ({ orderId }) => {
  const [formData, setFormData] = useState({
    startCity: '',
    distance: '',
    transporterId: '',
    useOwnTransport: false,
  });
  const [transporters, setTransporters] = useState([]);

  const { id } = useParams();

  useEffect(() => {
    const fetchTransporters = async () => {
      try {
        const response = await instance.get(
          '/api/wholesale/wholesale-order/' + id + '/set-delivery'
        );
        setTransporters(response.data); // assuming your backend returns an array of transporters
      } catch (error) {
        console.error('Failed to fetch transporters:', error);
      }
    };

    fetchTransporters();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await instance.post(
        `/api/wholesale/wholesale-order/${id}/set-delivery`,
        formData
      );
      alert('Delivery details updated!');
    } catch (err) {
      console.error(err);
      alert('Error updating delivery details');
    }
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-4 p-4 border rounded'>
      <h2 className='text-lg font-semibold'>Set Delivery</h2>
      <input
        type='text'
        placeholder='Start City'
        className='input input-bordered w-full'
        value={formData.startCity}
        onChange={(e) =>
          setFormData({ ...formData, startCity: e.target.value })
        }
        required
      />
      <input
        type='number'
        placeholder='Distance (km)'
        className='input input-bordered w-full'
        value={formData.distance}
        onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
        required
      />
      <label className='label cursor-pointer'>
        <span className='label-text'>Use Own Transport?</span>
        <input
          type='checkbox'
          className='checkbox'
          checked={formData.useOwnTransport}
          onChange={(e) =>
            setFormData({ ...formData, useOwnTransport: e.target.checked })
          }
        />
      </label>
      {!formData.useOwnTransport && (
        <select
          className='select select-bordered w-full'
          value={formData.transporterId}
          onChange={(e) =>
            setFormData({ ...formData, transporterId: e.target.value })
          }
          required
        >
          <option value=''>Select a transporter</option>
          {transporters.map((transporter) => (
            <option key={transporter._id} value={transporter._id}>
              {transporter.name || transporter.email}
            </option>
          ))}
        </select>
      )}
      <button className='btn btn-primary' type='submit'>
        Set Delivery
      </button>
    </form>
  );
};

export default SetDeliveryForm;
