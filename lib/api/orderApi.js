import api from '../api';

// public: create order
export const createOrder = async (orderPayload) => {
  const { data } = await api.post('/orders', orderPayload);
  return data.order;
};

// admin: get orders for logged-in admin (MOM or DAD)
export const fetchOrders = async () => {
  const { data } = await api.get('/orders');
  return data.orders;
};

// admin: update status
export const updateOrderStatus = async (id, status) => {
  const { data } = await api.patch(`/orders/${id}`, { status });
  return data.order;
};
