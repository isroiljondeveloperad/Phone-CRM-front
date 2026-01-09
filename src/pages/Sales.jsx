import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar, Clock, User, Phone, DollarSign, TrendingUp, Search } from 'lucide-react';
import api from '../api/api';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [phones, setPhones] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSales, setFilteredSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [newSale, setNewSale] = useState({
    imei: '',
    sold_date: new Date().toISOString().split('T')[0],
    sold_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    sell_price: '',
    customer_name: '',
    customer_phone: ''
  });

  const token = localStorage.getItem('authToken');

  useEffect(() => {
    fetchSales();
    fetchPhones();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredSales(sales);
    } else {
      const filtered = sales.filter(sale =>
        sale.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sale.imei.includes(searchQuery) ||
        sale.customer_name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSales(filtered);
    }
  }, [searchQuery, sales]);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const response = await api.getSales(token);
      if (response.success) {
        setSales(response.data);
        setFilteredSales(response.data);
      } else {
        setError(response.message || 'Failed to fetch sales');
      }
    } catch (error) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fetchPhones = async () => {
    try {
      const response = await api.getPhonesInStock(token);
      if (response.success) {
        setPhones(response.data);
      }
    } catch (error) {
      console.error('Error fetching phones:', error);
    }
  };

  const handleAddSale = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.recordSale(newSale, token);
      if (response.success) {
        setShowAddModal(false);
        setNewSale({
          imei: '',
          sold_date: new Date().toISOString().split('T')[0],
          sold_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
          sell_price: '',
          customer_name: '',
          customer_phone: ''
        });
        fetchSales(); // Refresh the sales list
        fetchPhones(); // Refresh the available phones
      } else {
        setError(response.message || 'Failed to record sale');
      }
    } catch (error) {
      setError('Network error occurred');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-12 bg-gray-100 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Sotuvlar</h1>
          <p className="text-gray-600">Barcha sotilgan telefonlar ro'yxati</p>
          
          <div className="mt-4 bg-white rounded-xl shadow-lg p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Model, IMEI yoki xaridor bo'yicha qidiring..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Jami Sotuvlar</p>
                <p className="text-2xl font-bold text-gray-800">{filteredSales.length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Umumiy Daromad</p>
                <p className="text-2xl font-bold text-gray-800">
                  ${filteredSales.reduce((sum, sale) => sum + parseFloat(sale.sell_price || 0), 0).toFixed(0)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Umumiy Foyda</p>
                <p className="text-2xl font-bold text-gray-800">
                  ${filteredSales.reduce((sum, sale) => sum + parseFloat(sale.profit || 0), 0).toFixed(0)}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">O'rtacha Foyda</p>
                <p className="text-2xl font-bold text-gray-800">
                  ${filteredSales.length > 0 ? (filteredSales.reduce((sum, sale) => sum + parseFloat(sale.profit || 0), 0) / filteredSales.length).toFixed(0) : '0'}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Sales Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl font-semibold text-gray-800">Sotuvlar Ro'yxati</h2>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                Yangi Sotuv
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"># Raqam</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Calendar className="inline h-4 w-4 mr-1" />Sotilgan Sana
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Clock className="inline h-4 w-4 mr-1" />Sotilgan Vaqt
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IMEI</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Olingan Narxi</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <User className="inline h-4 w-4 mr-1" />Xaridor Ismi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sotilgan Narxi</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Foyda</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSales.map((sale, index) => (
                  <tr key={sale.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sale.sold_date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sale.sold_time}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{sale.model}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">{sale.imei}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${parseFloat(sale.buy_price).toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{sale.customer_name || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">${parseFloat(sale.sell_price).toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-semibold">${parseFloat(sale.profit).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredSales.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Hech qanday sotuv topilmadi</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Sale Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-90vh overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Yangi Sotuv Qo'shish</h3>
              
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-4">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleAddSale}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">IMEI *</label>
                    <select
                      value={newSale.imei}
                      onChange={(e) => setNewSale({...newSale, imei: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Telefon tanlang...</option>
                      {phones.map(phone => (
                        <option key={phone.id} value={phone.imei}>
                          {phone.model} ({phone.imei})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sotilgan Sana *</label>
                    <input
                      type="date"
                      value={newSale.sold_date}
                      onChange={(e) => setNewSale({...newSale, sold_date: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sotilgan Vaqt *</label>
                    <input
                      type="time"
                      value={newSale.sold_time}
                      onChange={(e) => setNewSale({...newSale, sold_time: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sotilgan Narxi *</label>
                    <input
                      type="number"
                      step="0.01"
                      value={newSale.sell_price}
                      onChange={(e) => setNewSale({...newSale, sell_price: e.target.value})}
                      placeholder="Masalan: 550"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="0"
                      required
                    />
                  </div>

  
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setError('');
                    }}
                    className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                  >
                    Bekor Qilish
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                  >
                    Saqlash
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;