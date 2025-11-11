const products = [
  { id: 1, name: "Remera Negra", category: "remeras", price: 12000, description: "Remera de algodón" },
  { id: 2, name: "Pantalón Cargo", category: "pantalones", price: 25000, description: "Pantalón cómodo y moderno" },
  { id: 3, name: "Zapatillas Urbanas", category: "zapatillas", price: 30000, description: "Zapatillas para uso diario" },
  { id: 4, name: "Remera Blanca", category: "remeras", price: 11000, description: "Remera básica blanca" },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 700);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.find((p) => p.id === Number(id))), 700);
  });
};
