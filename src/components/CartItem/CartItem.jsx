import React from 'react'
import { useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice'
import styles from './CartItem.module.css'

const CartItem = ({ item }) => {
	const dispatch = useDispatch()

	const handleQuantityChange = newQuantity => {
		if (newQuantity >= 1 && newQuantity <= 99) {
			dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
		}
	}

	const handleRemove = () => {
		dispatch(removeFromCart(item.id))
	}

	return (
		<div className={styles.cartItem}>
			<div className={styles.itemImage}>
				<img
					src={item.image || 'https://via.placeholder.com/100x100?text=Product'}
					alt={item.name}
				/>
			</div>

			<div className={styles.itemDetails}>
				<h3 className={styles.itemName}>{item.name}</h3>
				<p className={styles.itemPrice}>{item.price} ₽ / шт.</p>
			</div>

			<div className={styles.quantityControl}>
				<button
					onClick={() => handleQuantityChange(item.quantity - 1)}
					className={styles.quantityBtn}
					disabled={item.quantity <= 1}
				>
					-
				</button>
				<span className={styles.quantity}>{item.quantity}</span>
				<button
					onClick={() => handleQuantityChange(item.quantity + 1)}
					className={styles.quantityBtn}
				>
					+
				</button>
			</div>

			<div className={styles.itemTotal}>
				<span className={styles.totalPrice}>
					{item.price * item.quantity} ₽
				</span>
				<button onClick={handleRemove} className={styles.removeBtn}>
					✕
				</button>
			</div>
		</div>
	)
}

export default CartItem
