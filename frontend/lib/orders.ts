
export type CustomerAddress = {
  id: string;
  name: string;
  phone: string;
  house: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  type: "Home" | "Work" | "Other";
};

export type CustomerOrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  emoji: string;
};

export type CustomerOrder = {
  id: string;
  date: string;
  status: "Confirmed" | "Preparing" | "Out for delivery" | "Delivered" | "Cancelled";
  items: CustomerOrderItem[];
  total: number;
  address: CustomerAddress;
  paymentMethod: string;
};

const ADDRESS_KEY = "aaspivo_addresses";
const ORDER_KEY = "aaspivo_orders";

export function getAddresses(): CustomerAddress[] {
  if (typeof window === "undefined") return [];

  try {
    const value = localStorage.getItem(ADDRESS_KEY);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed as CustomerAddress[] : [];
  } catch {
    return [];
  }
}

export function saveAddresses(addresses: CustomerAddress[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(ADDRESS_KEY, JSON.stringify(addresses));
  }
}

export function getOrders(): CustomerOrder[] {
  if (typeof window === "undefined") return [];

  try {
    const value = localStorage.getItem(ORDER_KEY);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed as CustomerOrder[] : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: CustomerOrder[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
  }
}
