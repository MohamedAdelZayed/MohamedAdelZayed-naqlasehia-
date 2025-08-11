
import { ToastContainer } from 'react-toastify';
import './App.css'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import ProductPage from './Pages/ProductPage';

function App() {

  return (
    <>

        <ToastContainer autoClose = {1500} />

        <Navbar/>

        <ProductPage/>

        <Footer/>

    </>
  )
}

export default App
