import React, { useState } from 'react';

function PhoneForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    buy_date: '',
    supplier: '',
    model: '',
    imei: '',
    storage: '',
    battery: '',
    buy_price: ''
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
    if (!formData.buy_date || !formData.supplier || !formData.model || 
        !formData.imei || !formData.storage || !formData.battery || !formData.buy_price) {
      alert('Barcha maydonlarni to\'ldiring!');
      return;
    }

    if (isNaN(formData.battery) || formData.battery < 0 || formData.battery > 100) {
      alert('Batareya foizi 0-100 oralig\'ida bo\'lishi kerak!');
      return;
    }

    if (isNaN(formData.buy_price) || formData.buy_price <= 0) {
      alert('To\'g\'ri narx kiriting!');
      return;
    }

    onSubmit({
      ...formData,
      battery: parseInt(formData.battery),
      buy_price: parseFloat(formData.buy_price)
    });
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6">Yangi Telefon Qo'shish</h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Olingan Sana *
          </label>
          <input
            type="date"
            name="buy_date"
            value={formData.buy_date}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Kimdan Olingan *
          </label>
          <input
            type="text"
            name="supplier"
            value={formData.supplier}
            onChange={handleChange}
            placeholder="Masalan: Ali Store"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Model *
          </label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            placeholder="Masalan: iPhone 13"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            IMEI *
          </label>
          <input
            type="text"
            name="imei"
            value={formData.imei}
            onChange={handleChange}
            placeholder="15 xonali raqam"
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Xotira *
          </label>
          <select
            name="storage"
            value={formData.storage}
            onChange={handleChange}
            className="input-field"
            required
          >
            <option value="">Tanlang</option>
            <option value="64GB">16GB</option>
            <option value="64GB">32GB</option>
            <option value="64GB">64GB</option>
            <option value="128GB">128GB</option>
            <option value="256GB">256GB</option>
            <option value="512GB">512GB</option>
            <option value="512GB">1TRB</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Batareya (%) *
          </label>
          <input
            type="number"
            name="battery"
            value={formData.battery}
            onChange={handleChange}
            min="0"
            max="100"
            placeholder="0-100"
            className="input-field"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Olingan Narxi ($) *
          </label>
          <input
            type="number"
            name="buy_price"
            value={formData.buy_price}
            onChange={handleChange}
            step="0.01"
            min="0"
            placeholder="Masalan: 500.00"
            className="input-field"
            required
          />
        </div>

        <div className="md:col-span-2 flex space-x-4">
          <button type="submit" className="btn-primary flex-1">
            Saqlash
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

export default PhoneForm;