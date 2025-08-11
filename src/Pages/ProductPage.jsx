
import { useSelector, useDispatch } from 'react-redux';
import ProductCard from './../Components/ProductCard';
import { fetchProducts } from './../redux/features/products/productSlice';
import { toast } from 'react-toastify';

import { FaSpinner } from "react-icons/fa";
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';


export default function ProductPage() {

  const { t } = useTranslation()

  const dispatch = useDispatch();
  
  const { items: products, loading, error } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // when error happen toast appear with the error
  useEffect( ()=> {
      
    if( error ){
        toast.error(t('errorMsg'))
    }

  } , [error] )


  if (loading) return <div className = " min-h-screen flex justify-center items-center"> <FaSpinner className='animate-spin text-4xl' /> </div>
  
  if (error) return <div className="min-h-screen flex justify-center items-center text-red-500 text-2xl font-bold"> {t('errorMsg')}! </div>

  if( products.length === 0 ) return <div className="min-h-screen flex justify-center items-center text-gray-600">{t('noProducts')}</div>

  

  return (
  
  <div className="px-6 md:px-16 lg:px-24 xl:px-32 pt-14 pb-28 bg-gray-50 dark:bg-gray-900 text-center mt-12">
  
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
  
        {products.map(product => (

          <ProductCard product={product} key={product.id} />
        
        ))}
  
      </div>
  
    </div>
  
);
}
