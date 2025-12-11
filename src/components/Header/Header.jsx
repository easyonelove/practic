import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
	FiHome,
	FiGrid,
	FiShoppingCart,
	FiMenu,
	FiInfo,
	FiBookOpen,
	FiMessageSquare,
	FiStar,
	FiPackage,
} from 'react-icons/fi'
import styles from './Header.module.css'

const Header = () => {
	const cartItems = useSelector(state => state.cart.items)
	const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

	const handleScrollClick = (e, sectionId) => {
		e.preventDefault()
		if (window.location.pathname === '/') {
			const element = document.getElementById(sectionId)
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' })
			}
		} else {
			window.location.href = '/'
			setTimeout(() => {
				const element = document.getElementById(sectionId)
				if (element) {
					element.scrollIntoView({ behavior: 'smooth' })
				}
			}, 100)
		}
	}

	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<Link to='/' className={styles.logo}>
					<span className={styles.logoIcon}>🌿</span>
					<span className={styles.logoText}>Garden</span>
				</Link>

				<nav className={styles.nav}>
					{/* Главная с якорными ссылками */}
					<Link
						to='/'
						onClick={e => handleScrollClick(e, 'hero')}
						className={styles.navItem}
					>
						<FiHome className={styles.navIcon} />
						<span>Главная</span>
					</Link>

					{/* Товары на главной (якорь) или отдельная страница */}
					<Link
						to='/'
						onClick={e => handleScrollClick(e, 'products')}
						className={styles.navItem}
					>
						<FiGrid className={styles.navIcon} />
						<span>Товары</span>
					</Link>

					{/* Категории на главной */}
					<Link
						to='/'
						onClick={e => handleScrollClick(e, 'categories')}
						className={styles.navItem}
					>
						<FiPackage className={styles.navIcon} />
						<span>Категории</span>
					</Link>

					{/* Отзывы на главной */}
					<Link
						to='/'
						onClick={e => handleScrollClick(e, 'testimonials')}
						className={styles.navItem}
					>
						<FiStar className={styles.navIcon} />
						<span>Отзывы</span>
					</Link>

					{/* Полный каталог (отдельная страница) */}
					<Link to='/products' className={styles.navItem}>
						<FiGrid className={styles.navIcon} />
						<span>Каталог</span>
					</Link>

					{/* Корзина */}
					<Link to='/cart' className={styles.navItem}>
						<FiShoppingCart className={styles.navIcon} />
						<span>Корзина</span>
						{cartCount > 0 && (
							<span className={styles.cartBadge}>{cartCount}</span>
						)}
					</Link>

					{/* Контакты */}
					<Link to='/contact' className={styles.navItem}>
						<FiMessageSquare className={styles.navIcon} />
						<span>Контакты</span>
					</Link>
				</nav>

				<button className={styles.menuButton} aria-label='Меню'>
					<FiMenu />
				</button>
			</div>
		</header>
	)
}

export default Header
