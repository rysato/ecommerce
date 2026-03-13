export const products = [
  { id: 1, name: "Headphone Bluetooth", price: 99.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", description: "Áudio de alta qualidade." },
  { id: 2, name: "Teclado Mecânico", price: 120.00, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500", description: "Switches azuis para digitação." },
  { id: 3, name: "Notebook UltraSlim 15\"", price: 3450.00, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80", description: "Notebook fino e leve com processador Intel i7, 16GB de RAM e SSD de 512GB, ideal para estudos e trabalho." }
];

export const getProducts = () => products;
export const getProductById = (id) => products.find(p => p.id === Number(id));