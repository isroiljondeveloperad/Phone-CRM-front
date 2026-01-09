import React, { useState } from 'react';

function SaleForm({ onSubmit, onCancel, availablePhones }) {
  const [formData, setFormData] = useState({
    imei: '',
    sold_date: new Date().toISOString().split('T')[0],
    sold_time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
    sell_price: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.imei || !formData.sold_date || !formData.sold_time || !formData.sell_price) {
      alert('Barcha maydonlarni to\'ldiring!');
      return;
    }

    if (isNaN(formData.sell_price) || formData.sell_price <= 0) {
      alert('To\'g\'ri sotuv narxini kiriting!');
      return;
    }

    onSubmit({
      ...formData,
      sell_price: parseFloat(formData.sell_price)
    });
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Telefon Sotish</h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Telefon tanlang *
          </label>
          <select
            name="imei"
            value={formData.imei}
            onChange={handleChange}
            className="input-field"
            required
          >
            <option value="">Mavjud telefonlarni tanlang</option>
            {availablePhones.map(phone => (
              <option key={phone.id} value={phone.imei}>
                {phone.model} - {phone.imei} (Olingan narx: ${phone.buy_price})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sotilgan Sana *
          </label>
          <input
            type="date"
            name="sold_date"
            value={formData.sold_date}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sotilgan Vaqt *
          </label>
          <input
            type="time"
            name="sold_time"
            value={formData.sold_time}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sotuv Narxi ($) *
          </label>
          <input
            type="number"
            name="sell_price"
            value={formData.sell_price}
            onChange={handleChange}
            step="0.01"
            min="0"
            placeholder="Masalan: 650.00"
            className="input-field"
            required
          />
        </div>

        <div className="md:col-span-2 flex space-x-4">
          <button type="submit" className="btn-primary flex-1">
            💰 Sotish
          </button>
          <button 
            type="button" 
            onClick={onCancel}
            className="btn-secondary flex-1"
          >
            Bekor Qilish
          </button>
        </div>
      </form>
    </div>
  );
}

export default SaleForm;