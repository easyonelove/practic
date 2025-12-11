import { FiShoppingCart } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import styles from './ProductCard.module.css'

const ProductCard = ({ product }) => {
	const dispatch = useDispatch()

	const handleAddToCart = () => {
		dispatch(
			addToCart({
				id: product.id,
				name: product.name,
				price: product.price,
				image: product.image,
			})
		)
	}

	return (
		<div className={styles.productCard}>
			<div className={styles.imageContainer}>
				<div
					className={styles.colorBlock}
					style={{ backgroundColor: product.imageColor || '#4CAF50' }}
				>
					<span className={styles.productInitial}>
						{product.name?.charAt(0) || 'G'}
					</span>
				</div>
				<div className={styles.categoryBadge}>
					{product.category || 'Садовые'}
				</div>
			</div>

			<div className={styles.productInfo}>
				<h3 className={styles.productName}>{product.name}</h3>
				<p className={styles.productDescription}>
					{product.description || 'Качественный садовый товар'}
				</p>

				<div className={styles.priceRow}>
					<span className={styles.productPrice}>
						{product.price ? `${product.price} ₽` : 'Цена по запросу'}
					</span>
					<button onClick={handleAddToCart} className={styles.addToCartButton}>
						<FiShoppingCart />
						<span>В корзину</span>
					</button>
				</div>
			</div>
		</div>
	)
}

export default ProductCard
