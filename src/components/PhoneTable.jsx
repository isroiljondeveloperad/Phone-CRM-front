import React from 'react';

function PhoneTable({ phones, onDelete, showActions = false }) {
  const getStatusColor = (status) => {
    return status === 'IN_STOCK' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  const getStatusText = (status) => {
    return status === 'IN_STOCK' ? 'Mavjud' : 'Sotilgan';
  };

  // Mobile view component
  const MobileView = () => (
    <div className="space-y-4">
      {phones.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>Ma'lumot mavjud emas</p>
        </div>
      ) : (
        phones.map((phone, index) => (
          <div key={phone.id} className="mobile-card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{phone.model}</h3>
                <p className="text-sm text-gray-600">#{index + 1}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(phone.status)}`}>
                {getStatusText(phone.status)}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">IMEI</p>
                <p className="font-mono text-gray-900">{phone.imei}</p>
              </div>
              <div>
                <p className="text-gray-600">Sana</p>
                <p className="text-gray-900">{new Date(phone.buy_date).toLocaleDateString('uz-UZ')}</p>
              </div>
              <div>
                <p className="text-gray-600">Xotira</p>
                <p className="text-gray-900">{phone.storage}</p>
              </div>
              <div>
                <p className="text-gray-600">Batareya</p>
                <p className="text-gray-900">{phone.battery}%</p>
              </div>
              <div>
                <p className="text-gray-600">Narxi</p>
                <p className="font-semibold text-gray-900">${phone.buy_price?.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-gray-600">Kimdan</p>
                <p className="text-gray-900">{phone.supplier}</p>
              </div>
            </div>
            
            {showActions && phone.status === 'IN_STOCK' && (
              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex justify-between space-x-2">
                  <button
                    onClick={() => onDelete(phone.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            )}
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
                Olingan Sana
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Kimdan
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Model
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                IMEI
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Xotira
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Batareya
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Olingan Narxi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              {showActions && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Harakatlar
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {phones.length === 0 ? (
              <tr>
                <td colSpan={showActions ? 10 : 9} className="px-6 py-4 text-center text-gray-500">
                  Ma'lumot mavjud emas
                </td>
              </tr>
            ) : (
              phones.map((phone, index) => (
                <tr key={phone.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(phone.buy_date).toLocaleDateString('uz-UZ')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {phone.supplier}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {phone.model}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono">
                    {phone.imei}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {phone.storage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${phone.battery}%` }}
                        ></div>
                      </div>
                      {phone.battery}%
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${phone.buy_price?.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(phone.status)}`}>
                      {getStatusText(phone.status)}
                    </span>
                  </td>
                  {showActions && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {phone.status === 'IN_STOCK' && (
                        <button
                          onClick={() => onDelete(phone.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          O'chirish
                        </button>
                      )}
                    </td>
                  )}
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

export default PhoneTable;