import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      const res = await api.get(
        `/product/getAll?search=${search}&category=${category}`,
      );

      setProducts(res.data.products);
    };
    getProducts();
  }, [search, category]);

  return (
    <div className="p-6">
      <div className="mb-5 flex flex-col justify-center items-center">
        <input
          type="text"
          placeholder="Product Search.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-1/4 outline-0 border rounded-2xl px-7 py-2"
        />
      </div>
      <div className="w-fit border-2 rounded-2xl px-3 py-2 mb-8">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className='outline-0'>
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothes">clothes</option>
          <option value="Toy">Toy</option>
        </select>
      </div>
      <div className="mb-6 flex flex-wrap gap-6 justify-center ">
        {products.map((product) => {
          return (
            <div
              key={product._id}
              className=" border-2 border-gray-200 rounded-2xl p-6 shadow-lg active:scale-105 transition-all duration-300"
            >
              <Link to={`/product/${product._id}`}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-50 h-50 object-contain rounded-2xl border-2 border-gray-200 p-3 mb-3"
                />
                <h2 className='text-2xl font-semibold'>{product.title}</h2>
                <h4 className="text-xl font-medium text-gray-500">₹ {product.price}</h4>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
