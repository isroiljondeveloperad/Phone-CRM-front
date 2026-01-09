import React from 'react';

function SummaryCards({ data }) {
  const cards = [
    {
      title: "Qolgan Tovarlar Soni",
      value: data?.stock_count || 0,
      subtitle: "ta telefon",
      color: "bg-blue-500",
      icon: "📱"
    },
    {
      title: "Qolgan Tovarlar Summasi",
      value: `$${data?.stock_sum?.toLocaleString() || 0}`,
      subtitle: "investitsiya",
      color: "bg-green-500",
      icon: "💰"
    },
    {
      title: "Sotilgan Tovarlar Soni",
      value: data?.sold_count || 0,
      subtitle: "ta telefon",
      color: "bg-purple-500",
      icon: "✅"
    },
    {
      title: "Sotilgan Tovarlar Summasi",
      value: `$${data?.sold_sum?.toLocaleString() || 0}`,
      subtitle: "daromad",
      color: "bg-orange-500",
      icon: "📈"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="card transform hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <p className="text-3xl font-bold mt-2">{card.value}</p>
              <p className="text-sm text-gray-500 mt-1">{card.subtitle}</p>
            </div>
            <div className={`${card.color} w-12 h-12 rounded-full flex items-center justify-center text-2xl`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;