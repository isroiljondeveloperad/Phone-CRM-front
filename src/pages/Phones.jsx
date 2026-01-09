import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calendar, Battery, HardDrive, Store, DollarSign, Search, ShoppingCart } from 'lucide-react';
import api from '../api/api';

const Phones = () => {
  const [phones, setPhones] = useState([]);
  const [showSellModal, setShowSellModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPhones, setFilteredPhones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPhone, setSelectedPhone] = useState(null);
  
  // Add phone form state
  const [newPhone, setNewPhone] = useState({
    buy_date: new Date().toISOString().split('T')[0],
    supplier: '',
    model: '',
    imei: '',
    storage: '',
    battery: '',
    buy_price: ''
  });

  const [newSale, setNewSale] = useState({
    sold_date: new Date().toISOString().split('T')[0],
    sold_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    sell_price: '',
    customer_name: '',
    customer_phone: ''
  });

  const token = localStorage.getItem('authToken');

  useEffect(() => {
    fetchPhones();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPhones(phones);
    } else {
      const filtered = phones.filter(phone =>
        phone.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phone.imei.includes(searchQuery) ||
        phone.imei.endsWith(searchQuery) ||
        phone.imei.startsWith(searchQuery)
      );
      setFilteredPhones(filtered);
    }
  }, [searchQuery, phones]);

  const fetchPhones = async () => {
    try {
      setLoading(true);
      const response = await api.getPhonesInStock(token); // Changed to getPhonesInStock to only show in-stock items
      if (response.success) {
        setPhones(response.data);
        setFilteredPhones(response.data);
      } else {
        setError(response.message || 'Failed to fetch phones');
      }
    } catch (error) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPhone = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.addPhone(newPhone, token);
      if (response.success) {
        setNewPhone({
          buy_date: new Date().toISOString().split('T')[0],
          supplier: '',
          model: '',
          imei: '',
          storage: '',
          battery: '',
          buy_price: ''
        });
        fetchPhones(); // Refresh the phone list
      } else {
        setError(response.message || 'Failed to add phone');
      }
    } catch (error) {
      setError('Network error occurred');
    }
  };

  const handleDeletePhone = async (id) => {
    if (!window.confirm('Haqiqatdan ham ushbu telefonni o\'chirmoqchimisiz?')) return;
    
    try {
      const response = await api.deletePhone(id, token);
      if (response.success) {
        fetchPhones(); // Refresh the phone list
      } else {
        setError(response.message || 'Failed to delete phone');
      }
    } catch (error) {
      setError('Network error occurred');
    }
  };

  const handleSellPhone = (phone) => {
    setSelectedPhone(phone);
    setNewSale({
      sold_date: new Date().toISOString().split('T')[0],
      sold_time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      sell_price: '',
      customer_name: '',
      customer_phone: ''
    });
    setShowSellModal(true);
  };

  const handleRecordSale = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedPhone) {
      setError('No phone selected for sale');
      return;
    }

    try {
      const saleData = {
        ...newSale,
        imei: selectedPhone.imei,
        model: selectedPhone.model,
        buy_price: selectedPhone.buy_price
      };

      const response = await api.recordSale(saleData, token);
      if (response.success) {
        setShowSellModal(false);
        setSelectedPhone(null);
        fetchPhones(); // Refresh the phone list to remove sold item
        window.location.href = '/sales'; // Redirect to sales page to see the new sale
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
        {/* Add Phone Form - Outside the table */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Yangi Telefon Qo'shish</h2>
          <form onSubmit={handleAddPhone} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sana</label>
              <input
                type="date"
                value={newPhone.buy_date}
                onChange={(e) => setNewPhone({...newPhone, buy_date: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Yetkazuvchi</label>
              <input
                type="text"
                value={newPhone.supplier}
                onChange={(e) => setNewPhone({...newPhone, supplier: e.target.value})}
                placeholder="Yetkazuvchi nomini kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
              <input
                type="text"
                value={newPhone.model}
                onChange={(e) => setNewPhone({...newPhone, model: e.target.value})}
                placeholder="Telefon modelini kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">IMEI</label>
              <input
                type="text"
                value={newPhone.imei}
                onChange={(e) => setNewPhone({...newPhone, imei: e.target.value})}
                placeholder="IMEI raqamini kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Xotira</label>
              <input
                type="text"
                value={newPhone.storage}
                onChange={(e) => setNewPhone({...newPhone, storage: e.target.value})}
                placeholder="Xotira hajmini kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Batareya</label>
              <input
                type="number"
                value={newPhone.battery}
                onChange={(e) => setNewPhone({...newPhone, battery: e.target.value})}
                placeholder="Batareya foizini kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                max="100"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Narxi</label>
              <input
                type="number"
                step="0.01"
                value={newPhone.buy_price}
                onChange={(e) => setNewPhone({...newPhone, buy_price: e.target.value})}
                placeholder="Narxini kiriting"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
                required
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Plus className="h-4 w-4" />
                Qo'shish
              </button>
            </div>
          </form>
        </div>

        {/* Search and Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Kiruvchi Telefonlar (Kirim)</h1>
          <p className="text-gray-600">Hozirda do'konda mavjud bo'lgan telefonlar</p>
          
          <div className="mt-4 bg-white rounded-xl shadow-lg p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Telefon modeli yoki IMEI bo'yicha qidiring..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Jami Telefonlar</p>
                <p className="text-2xl font-bold text-gray-800">{filteredPhones.length}</p>
              </div>
              <HardDrive className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Umumiy Qiymat</p>
                <p className="text-2xl font-bold text-gray-800">
                  ${filteredPhones.reduce((sum, phone) => sum + parseFloat(phone.buy_price || 0), 0).toFixed(0)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">O'rtacha Batareya</p>
                <p className="text-2xl font-bold text-gray-800">
                  {filteredPhones.length > 0 
                    ? Math.round(filteredPhones.reduce((sum, phone) => sum + parseInt(phone.battery || 0), 0) / filteredPhones.length) 
                    : 0}%
                </p>
              </div>
              <Battery className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Phones Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">Telefonlar Ro'yxati</h2>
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IMEI</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Calendar className="inline h-4 w-4 mr-1" />Sana
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Store className="inline h-4 w-4 mr-1" />Yetkazuvchi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <HardDrive className="inline h-4 w-4 mr-1" />Xotira
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Battery className="inline h-4 w-4 mr-1" />Batareya
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Narxi</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amallar</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredPhones.map((phone, index) => (
                  <tr key={phone.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{phone.model}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 font-mono">{phone.imei}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{phone.buy_date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{phone.supplier}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{phone.storage}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Battery className={`h-4 w-4 mr-1 ${parseInt(phone.battery) > 70 ? 'text-green-500' : parseInt(phone.battery) > 30 ? 'text-yellow-500' : 'text-red-500'}`} />
                        <span className={`text-sm ${parseInt(phone.battery) > 70 ? 'text-green-600' : parseInt(phone.battery) > 30 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {phone.battery}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${parseFloat(phone.buy_price).toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        phone.status === 'IN_STOCK' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {phone.status === 'IN_STOCK' ? 'Kirimda' : 'Sotilgan'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <button
                        onClick={() => handleSellPhone(phone)}
                        className="text-blue-600 hover:text-blue-900 transition-colors duration-200"
                        title="Sotish"
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePhone(phone.id)}
                        className="text-red-600 hover:text-red-900 transition-colors duration-200"
                        title="O'chirish"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPhones.length === 0 && (
            <div className="text-center py-12">
              <HardDrive className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Hech qanday telefon topilmadi</p>
            </div>
          )}
        </div>
      </div>

      {/* Sell Phone Modal */}
      {showSellModal && selectedPhone && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-90vh overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Telefonni Sotish</h3>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-800 mb-2">Telefon Ma'lumotlari:</h4>
                <p className="text-sm text-gray-600"><span className="font-medium">Model:</span> {selectedPhone.model}</p>
                <p className="text-sm text-gray-600"><span className="font-medium">IMEI:</span> {selectedPhone.imei}</p>
                <p className="text-sm text-gray-600"><span className="font-medium">Narxi:</span> ${parseFloat(selectedPhone.buy_price).toFixed(2)}</p>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 mb-4">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleRecordSale}>
                <div className="space-y-4">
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
                      placeholder="Sotilgan narxini kiriting"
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
                      setShowSellModal(false);
                      setSelectedPhone(null);
                      setError('');
                    }}
                    className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors duration-200"
                  >
                    Bekor Qilish
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200"
                  >
                    Sotish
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

export default Phones;