export const products = [
    { id: 1, name: "Wireless Headphones", price: 99.99, image: "link_da_imagem", description: "Fone Bluetooth..." },
    { id: 2, name: "Mechanical Keyboard", price: 120.00, image: "link_da_imagem", description: "Teclado mecânico..." }

  ];
  
  export const getProducts = () => products;
  export const getProductById = (id) => products.find(p => p.id === Number(id));