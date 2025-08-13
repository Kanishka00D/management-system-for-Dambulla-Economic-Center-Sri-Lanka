import React from 'react';
import { Route, Routes } from 'react-router';
import { ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './Pages/Home';

import FarmerRegister from './components/farmer/FarmerRegister';
import FarmerLoginPage from './components/farmer/FarmerLoginPage';
import FarmerDashboard from './components/farmer/FarmerDashboard';
import FarmerProducts from './components/farmer/FarmerProducts';
import FarmerOrders from './components/farmer/FarmerOrders';
import FarmerDelivery from './components/farmer/FarmerDelivery';

import WholeSellerRegister from './components/wholeseller/WholeSellerRegister';
import WholeSellerLogin from './components/wholeseller/WholeSellerLogin';
import WholesellerDashboard from './components/wholeseller/WholesellerDashboard';
import ViewProducts from './components/wholeseller/ViewProducts';
import PlaceOrder from './components/wholeseller/PlaceOrder';
import ViewOrders from './components/wholeseller/ViewOrders';

import TransporterRegister from './components/transporter/TransporterRegister';
import TransporterLogin from './components/transporter/TransporterLogin';
import TransporterDashboard from './components/transporter/TransporterDashboard';

import AdminRegister from './components/admin/AdminRegister';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<FarmerRegister />} />
        <Route path='/login' element={<FarmerLoginPage />} />
        <Route path='/farmer-dashboard' element={<FarmerDashboard />} />
        <Route path='/products' element={<FarmerProducts />} />
        <Route path='/farmer-orders' element={<FarmerOrders />} />
        <Route path='/set-delivery/:id' element={<FarmerDelivery />} />
        <Route path='/wholeseller-register' element={<WholeSellerRegister />} />
        <Route path='/wholeseller-login' element={<WholeSellerLogin />} />
        <Route
          path='/wholeseller-dashboard'
          element={<WholesellerDashboard />}
        />
        <Route path='/wholeseller/all-products' element={<ViewProducts />} />
        <Route path='/wholeseller/order/:id' element={<PlaceOrder />} />
        <Route path='/wholeseller-orders' element={<ViewOrders />} />
        <Route path='/transporter/register' element={<TransporterRegister />} />
        <Route path='/transporter/login' element={<TransporterLogin />} />
        <Route
          path='/transporter/dashboard'
          element={<TransporterDashboard />}
        />
        <Route path='/admin/register' element={<AdminRegister />} />
        <Route path='/admin/login' element={<AdminLogin />} />
        <Route path='/admin/dashboard' element={<AdminDashboard />} />
      </Routes>
      <ToastContainer
        position='top-right'
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='dark'
        transition={Bounce}
      />
    </div>
  );
};

export default App;
