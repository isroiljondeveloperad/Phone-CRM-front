import React from 'react';

function SaleTable({ sales, phones = [] }) {
  // Mobile view component
  const MobileView = () => (
    <div className="space-y-4">
      {sales.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>Hali sotuv amalga oshirilmagan</p>
        </div>
      ) : (
        sales.map((sale, index) => (
          <div key={sale.id} className="mobile-card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{sale.model}</h3>
                <p className="text-sm text-gray-600">Sotuv #{index + 1}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">${sale.sell_price?.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Sotuv narxi</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Model</p>
                <p className="text-gray-900">{sale.model}</p>
              </div>
              <div>
                <p className="text-gray-600">IMEI</p>
                <p className="font-mono text-gray-900">{sale.imei}</p>
              </div>
              <div>
                <p className="text-gray-600">Sana</p>
                <p className="text-gray-900">{new Date(sale.sold_date).toLocaleDateString('uz-UZ')}</p>
              </div>
              <div>
                <p className="text-gray-600">Vaqt</p>
                <p className="text-gray-900">{sale.sold_time}</p>
              </div>
              <div>
                <p className="text-gray-600">Olingan Narxi</p>
                <p className="text-gray-900">
                  ${(() => {
                    const phone = phones.find(p => p.imei === sale.imei);
                    return phone ? (parseFloat(phone.buy_price) || 0).toLocaleString() : '0';
                  })()}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Sotilgan Narxi</p>
                <p className="text-gray-900">
                  ${sale.sell_price?.toLocaleString() || '0'}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Foyda</p>
                <p className="text-gray-900">
                  ${(() => {
                    const phone = phones.find(p => p.imei === sale.imei);
                    const buyPrice = phone ? parseFloat(phone.buy_price) || 0 : 0;
                    const sellPrice = parseFloat(sale.sell_price) || 0;
                    const profit = sellPrice - buyPrice;
                    return profit.toLocaleString();
                  })()}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Mijoz Ismi</p>
                <p className="text-gray-900">{sale.customer_name || 'Noma\'lum'}</p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // Desktop view component
  const DesktopView = () => (
    <div className="table-container">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                №
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                №
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sotilgan Sana
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sotilgan Vaqt
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Model
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                IMEI
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Olingan Narxi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mijoz Ismi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sotilgan Narxi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Foyda
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sales.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                  Hali sotuv amalga oshirilmagan
                </td>
              </tr>
            ) : (
              sales.map((sale, index) => (
                <tr key={sale.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(sale.sold_date).toLocaleDateString('uz-UZ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sale.sold_time}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sale.model}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                    {sale.imei}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${(() => {
                      const phone = phones.find(p => p.imei === sale.imei);
                      return phone ? (parseFloat(phone.buy_price) || 0).toLocaleString() : '0';
                    })()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sale.customer_name || 'Noma\'lum'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="font-semibold text-green-600">
                      ${sale.sell_price?.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="font-semibold text-blue-600">
                      ${(() => {
                      const phone = phones.find(p => p.imei === sale.imei);
                      const buyPrice = phone ? parseFloat(phone.buy_price) || 0 : 0;
                      const sellPrice = parseFloat(sale.sell_price) || 0;
                      const profit = sellPrice - buyPrice;
                      return profit.toLocaleString();
                    })()}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      {/* Mobile View */}
      <div className="md:hidden">
        <MobileView />
      </div>
      
      {/* Desktop View */}
      <div className="hidden md:block">
        <DesktopView />
      </div>
    </div>
  );
}

export default SaleTable;