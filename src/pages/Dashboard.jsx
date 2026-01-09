import React, { useState, useEffect } from 'react';
import api from '../api/api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalPhones: 0,
    totalValue: 0,
    soldPhones: 0,
    totalRevenue: 0,
    profit: 0,
    supplierStats: {}
  });

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      return;
    }
    
    const fetchStats = async () => {
      try {
        const phonesResponse = await api.getPhones(token);
        const salesResponse = await api.getSales(token);
        const reportResponse = await api.getReportSummary(token);
        
        if (phonesResponse.success && salesResponse.success && reportResponse.success) {
          const phones = phonesResponse.data;
          const sales = salesResponse.data;
          const report = reportResponse.data;
          
          const inStockPhones = phones.filter(p => p.status === 'IN_STOCK');
          const totalValue = report.stock_sum;
          const totalRevenue = report.sold_sum;
          const soldCount = report.sold_count;
          
          // Calculate profit based on actual sales data
          let totalCost = 0;
          sales.forEach(sale => {
            const phone = phones.find(p => p.imei === sale.imei);
            if (phone) {
              totalCost += parseFloat(phone.buy_price) || 0;
            }
          });
          const profit = totalRevenue - totalCost;
          
          // Calculate supplier statistics
          const supplierStats = {};
          phones.forEach(phone => {
            const supplier = phone.supplier;
            if (!supplierStats[supplier]) {
              supplierStats[supplier] = {
                phones: 0,
                totalValue: 0,
                sold: 0,
                inStock: 0
              };
            }
            supplierStats[supplier].phones++;
            supplierStats[supplier].totalValue += parseFloat(phone.buy_price) || 0;
            if (phone.status === 'SOLD') {
              supplierStats[supplier].sold++;
            } else {
              supplierStats[supplier].inStock++;
            }
          });
          
          setStats({
            totalPhones: report.stock_count,
            totalValue: totalValue,
            soldPhones: soldCount,
            totalRevenue: totalRevenue,
            profit: profit,
            supplierStats: supplierStats
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    
    fetchStats();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          📊 Magazin Statistikasi
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Biznesingizning barcha muhim ko'rsatkichlari bir joyda
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Available Phones */}
        <div className="group relative bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-blue-500/25 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-blue-100 text-sm font-medium tracking-wide uppercase mb-2">Mavjud Telefonlar</p>
                <p className="text-5xl font-bold tracking-tight">{stats.totalPhones}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/30 transition-all duration-300">
                <span className="text-4xl">📱</span>
              </div>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full w-3/4"></div>
            </div>
          </div>
        </div>

        {/* Inventory Value */}
        <div className="group relative bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-emerald-500/25 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-emerald-100 text-sm font-medium tracking-wide uppercase mb-2">Inventar Qiymati</p>
                <p className="text-4xl font-bold tracking-tight">${stats.totalValue.toLocaleString()}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/30 transition-all duration-300">
                <span className="text-4xl">💰</span>
              </div>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full w-4/5"></div>
            </div>
          </div>
        </div>

        {/* Sold Phones */}
        <div className="group relative bg-gradient-to-br from-violet-500 to-violet-700 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-violet-500/25 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-violet-100 text-sm font-medium tracking-wide uppercase mb-2">Sotilgan Telefonlar</p>
                <p className="text-5xl font-bold tracking-tight">{stats.soldPhones}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/30 transition-all duration-300">
                <span className="text-4xl">✅</span>
              </div>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full w-2/3"></div>
            </div>
          </div>
        </div>

        {/* Profit/Loss Card */}
        <div className={`group relative rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-all duration-500 overflow-hidden ${
          stats.profit >= 0 
            ? 'bg-gradient-to-br from-green-500 to-emerald-600 hover:shadow-green-500/25' 
            : 'bg-gradient-to-br from-red-500 to-orange-600 hover:shadow-red-500/25'
        }`}>
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className={`text-sm font-medium tracking-wide uppercase mb-2 ${
                  stats.profit >= 0 ? 'text-green-100' : 'text-red-100'
                }`}>
                  {stats.profit >= 0 ? 'Foyda' : 'Zarar'}
                </p>
                <p className="text-4xl font-bold tracking-tight">
                  ${Math.abs(stats.profit).toLocaleString()}
                </p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/30 transition-all duration-300">
                <span className="text-4xl">{stats.profit >= 0 ? '📈' : '📉'}</span>
              </div>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div className={`h-full rounded-full w-${stats.profit >= 0 ? 'full' : '1/2'} ${
                stats.profit >= 0 ? 'bg-white' : 'bg-white'
              }`}></div>
            </div>
          </div>
        </div>
      </div>
      {/* Supplier Statistics */}
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-100/50 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="mr-3 text-3xl">🏢</span>
          Yetkazuvchi Statistikasi
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.keys(stats.supplierStats).map((supplier, index) => {
            const supplierStat = stats.supplierStats[supplier];
            return (
              <div key={supplier} className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-xl transform transition-all duration-300">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-amber-100 text-sm font-medium uppercase tracking-wide">Yetkazuvchi</p>
                    <p className="text-2xl font-bold mt-1">{supplier}</p>
                    <p className="text-amber-200 text-sm mt-1">Jami: {supplierStat.phones} ta</p>
                    <p className="text-amber-200 text-sm">Mavjud: {supplierStat.inStock} ta</p>
                    <p className="text-amber-200 text-sm">Sotilgan: {supplierStat.sold} ta</p>
                    <p className="text-amber-200 text-sm mt-1">Qiymati: ${supplierStat.totalValue.toLocaleString()}</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3">
                    <span className="text-2xl">🛒</span>
                  </div>
                </div>
              </div>
            );
          })}
          {Object.keys(stats.supplierStats).length === 0 && (
            <div className="col-span-full text-center py-8 text-gray-500">
              <p>Hali yetkazuvchi statistikasi mavjud emas</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Performance Overview */}
      <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-gray-100/50">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="mr-3 text-3xl">🎯</span>
          Ishlash Ko'rsatkichlari
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
              <span className="text-2xl font-bold">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Samaradorlik</h3>
            <p className="text-3xl font-bold text-blue-600">85%</p>
            <p className="text-gray-600 mt-2">Sotish darajasi</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
              <span className="text-2xl font-bold">⏱️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Tezlik</h3>
            <p className="text-3xl font-bold text-green-600">2.5</p>
            <p className="text-gray-600 mt-2">Kun/telefon</p>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-full mb-4">
              <span className="text-2xl font-bold">⭐</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Reyting</h3>
            <p className="text-3xl font-bold text-purple-600">4.8</p>
            <p className="text-gray-600 mt-2">Mijozlar bahosi</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;