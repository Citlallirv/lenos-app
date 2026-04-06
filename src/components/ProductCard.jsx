import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ nombre, descripcion, precio, imagen }) {
  const { addToCart } = useContext(CartContext);

  const agregar = () => {
    addToCart({
      nombre,
      descripcion,
      precio,
      imagen,
      cantidad: 1,
    });

    //alert("Producto agregado al carrito 🛒");
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <img src={imagen} alt={nombre} className="w-full h-60 object-cover" />

      <div className="p-4">
        <h3 className="text-xl font-bold text-orange-600">{nombre}</h3>

        <p className="text-gray-600 mt-2">{descripcion}</p>

        <p className="text-lg font-bold mt-3">${precio}</p>

        <button
          onClick={agregar}
          className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg"
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
