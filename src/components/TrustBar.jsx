import React from 'react';
import { Truck, ShieldCheck, Wrench, MapPin } from 'lucide-react';

export default function TrustBar() {
  const items = [
    {
      Icon: Truck,
      title: 'Доставка по всей РФ',
      desc: 'Отгрузка в день оплаты'
    },
    {
      Icon: ShieldCheck,
      title: '1 год гарантии',
      desc: 'Комплектующие в наличии'
    },
    {
      Icon: Wrench,
      title: 'Заводской запуск',
      desc: 'Проверка перед отгрузкой'
    },
    {
      Icon: MapPin,
      title: 'Осмотр в демо-зале',
      desc: 'Покажем работу оборудования'
    }
  ];

  return (
    <section className="trustbar-section">
      <div className="container">
        <div className="trustbar-grid">
          {items.map((item, idx) => {
            const IconComponent = item.Icon;
            return (
              <div key={idx} className="trustbar-item">
                <div className="trustbar-icon-wrap" aria-hidden="true">
                  <IconComponent size={20} strokeWidth={1.75} className="trustbar-icon-svg" />
                </div>
                <div className="trustbar-text">
                  <span className="trustbar-title">{item.title}</span>
                  <span className="trustbar-desc">{item.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
