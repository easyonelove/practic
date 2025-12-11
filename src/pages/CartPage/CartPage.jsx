import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { clearCart } from '../../store/slices/cartSlice'
import CartItem from '../../components/CartItem/CartItem'
import styles from './CartPage.module.css'

const CartPage = () => {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const { items, total } = useSelector(state => state.cart)

	const handleClearCart = () => {
		if (window.confirm('Очистить всю корзину?')) {
			dispatch(clearCart())
		}
	}

	const handleCheckout = () => {
		if (items.length === 0) {
			alert('Добавьте товары в корзину')
			return
		}
		navigate('/checkout')
	}

	if (items.length === 0) {
		return (
			<div className={styles.emptyCart}>
				<div className={styles.emptyCartContent}>
					<h2>🛒 Ваша корзина пуста</h2>
					<p>Добавьте товары из каталога</p>
					<Link to='/products' className={styles.shopButton}>
						Перейти к покупкам
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className={styles.cartPage}>
			<div className={styles.pageHeader}>
				<h1>Корзина покупок</h1>
				<button onClick={handleClearCart} className={styles.clearCartButton}>
					Очистить корзину
				</button>
			</div>

			<div className={styles.cartContent}>
				<div className={styles.cartItems}>
					{items.map(item => (
						<CartItem key={item.id} item={item} />
					))}
				</div>

				<div className={styles.orderSummary}>
					<h2>Сумма заказа</h2>

					<div className={styles.summaryRow}>
						<span>Товары ({items.length})</span>
						<span>{total} ₽</span>
					</div>

					<div className={styles.summaryRow}>
						<span>Доставка</span>
						<span className={styles.freeDelivery}>Бесплатно</span>
					</div>

					<div className={styles.divider}></div>

					<div className={styles.totalRow}>
						<span>Итого</span>
						<span className={styles.totalAmount}>{total} ₽</span>
					</div>

					<button onClick={handleCheckout} className={styles.checkoutButton}>
						Оформить заказ
					</button>

					<Link to='/products' className={styles.continueShopping}>
						← Продолжить покупки
					</Link>
				</div>
			</div>
		</div>
	)
}

export default CartPage
