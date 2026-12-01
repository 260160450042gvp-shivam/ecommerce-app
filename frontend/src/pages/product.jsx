import { useState, useEffect } from "react";
import api from "../api/axios";
import { useParams } from "react-router";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState([null]);
  useEffect(() => {
    const getProduct = async () => {
      const res = await api.get("/product/getAll/");

      const items = res.data.products.find((item) => item._id === id);
      setProduct(items);
    };
    getProduct();
  }, []);

  if(!product) {
    return (
      <div className="w-screen min-h-fit flex flex-col justify-start items-center mt-15">
        <h1 className="text-2xl font-semibold text-gray-700">Product not found</h1>
      </div>
    )
  }

  return (
    <div className="w-screen min-h-fit flex flex-col justify-start items-center mt-15">
      <div className="border-2 border-gray-200 rounded-2xl p-6 shadow-lg ">
        <img
          src={product.image}
          alt="not found"
          className="w-80 h-80 object-contain mb-5 rounded-2xl"
        />
        <div className="flex flex-col gap-2 mb-5">
          <h2 className="text-2xl font-bold text-cyan-700">{product.title}</h2>
          <h1 className="text-2xl font-semibold text-gray-700">
            ₹ {product.price}
          </h1>
          <h4 className="text-gray-600 font-medium">{product.description}</h4>
        </div>
        <div className="w-full flex flex-row justify-end ">
          <button
            type="button"
            className="px-6 py-1.5 shadow-lg bg-cyan-700 rounded-2xl active:scale-95 transition duration-100"
          >
            🛒
          </button>
        </div>
      </div>
     
    </div>
  );
};
export default Product;
