import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import HomePage from './pages/HomePage/HomePage'
import ProductsPage from './pages/ProductsPage/ProductsPage'
import CartPage from './pages/CartPage/CartPage'
import CheckoutPage from './pages/CheckoutPage/CheckoutPage'
import ContactPage from './pages/ContactPage/ContactPage'
import './App.css'

function App() {
	return (
		<BrowserRouter>
			<div className='app'>
				<Header />
				<main className='main-content'>
					<Routes>
						<Route path='/' element={<HomePage />} />
						<Route path='/products' element={<ProductsPage />} />
						<Route path='/cart' element={<CartPage />} />
						<Route path='/checkout' element={<CheckoutPage />} />
						<Route path='/contact' element={<ContactPage />} />
					</Routes>
				</main>
				<Footer />
			</div>
		</BrowserRouter>
	)
}

export default App
