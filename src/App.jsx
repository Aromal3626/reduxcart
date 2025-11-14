
import './App.css'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import Product from './pages/Product'
import Wishlist from './pages/Wishlist'

faHouse

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/' element={<Wishlist/>}/>
        <Route path='/' element={<Checkout/>}/>
        <Route path='/view/:id/product' element={<Product/>}/>
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
    </>
  )
}

export default App
