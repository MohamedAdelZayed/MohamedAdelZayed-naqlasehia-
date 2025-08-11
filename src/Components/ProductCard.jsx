import { useTranslation } from "react-i18next";
import { FaStar } from "react-icons/fa";

export default function ProductCard({ product }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 flex flex-col">
      
      <a>
        <img
          className="p-8 rounded-t-lg object-contain h-40 sm:h-48 w-full"
          src={product.image}
          alt={product.title}
        />
      </a>

      <div className="px-5 pb-5">

        <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
          {product.title.split(" ", 3).join(" ")}
        </h5>

        <h3 className="text-gray-500 mt-2 mb-1 dark:text-gray-400">
          {product.category}
        </h3>

        <div className="flex items-center justify-between px-1 mt-2.5 mb-5">

          <div className="flex items-center justify-between">

            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              ${product.price}
            </span>

          </div>

          <div className="flex items-center gap-2">
          
            <FaStar className="text-yellow-500" />
          
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-2 rounded-sm dark:bg-blue-200 dark:text-blue-800">
              {product.rating.rate}
            </span>
         
          </div>
        
        </div>

        <button type = "button"
          className="w-full text-white mt-2 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300
                     font-medium rounded-lg text-sm px-5 py-2.5 text-center
                     dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
        
          {t("card.addToCart")}
        
        </button>
      
      </div>
    
    </div>
  
);
}
