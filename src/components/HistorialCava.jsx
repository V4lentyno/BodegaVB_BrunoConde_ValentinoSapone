import React, { useState } from 'react';

const HistorialCava = ({ orders }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const toggleOrder = (orderId) => {
    if (selectedOrder === orderId) {
      setSelectedOrder(null);
    } else {
      setSelectedOrder(orderId);
    }
  };

  return (
    <>
      <h2 className="section-title text-left mb-24 font-2rem">
        Historial de Cava
      </h2>

      <div className="history-list">
        {orders && orders.length > 0 ? (
          orders.map(order => (
            <div key={order.id} className="history-card cursor-pointer" onClick={() => toggleOrder(order.id)}>
              
              {/* Resumen */}
              <div className="history-header">
                <div className="history-header-left">
                  <p>Pedido #{order.id}</p>
                  <p>{order.date}</p>
                </div>
                <div className="history-header-right">
                  <p>${order.total.toLocaleString('es-ES')}</p>
                  <p>{order.status}</p>
                </div>
              </div>

              {/* Detalle */}
              {selectedOrder === order.id && (
                <div className="history-body">
                  <ul className="history-items">
                    {order.items.map((item, index) => (
                      <li key={index} className="history-item">
                        <span><span className="history-item-qty">{item.qty}x</span> {item.name}</span>
                        <span>${item.sum.toLocaleString('es-ES')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p className="text-muted">Aún no has realizado pedidos.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default HistorialCava;
