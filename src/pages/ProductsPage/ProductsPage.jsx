import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../store/slices/productsSlice'
import ProductCard from '../../components/ProductCard/ProductCard'
import Loader from '../../components/Loader/Loader'
import styles from './ProductsPage.module.css'

const ProductsPage = () => {
	const dispatch = useDispatch()
	const { items: products, status } = useSelector(state => state.products)
	const [searchTerm, setSearchTerm] = useState('')
	const [selectedCategory, setSelectedCategory] = useState('all')

	useEffect(() => {
		if (status === 'idle') {
			dispatch(fetchProducts())
		}
	}, [dispatch, status])

	const demoProducts = [
		{
			id: 1,
			name: 'Садовые грабли',
			price: 1299,
			category: 'Инструменты',
			description: 'Прочные грабли для уборки листьев',
			image: '/garden-shop-quick/public/images/img1.png',
		},
		{
			id: 2,
			name: 'Лейка садовая',
			price: 799,
			category: 'Полив',
			description: 'Объем 5 литров, металлическая',
			image: 'https://images.unsplash.com/photo-1562123287-43e2977e4c4a?w-300',
		},
		{
			id: 3,
			name: 'Садовые перчатки',
			price: 499,
			category: 'Аксессуары',
			description: 'Прочные кожаные перчатки',
			image:
				'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300',
		},
		{
			id: 4,
			name: 'Секатор',
			price: 1599,
			category: 'Инструменты',
			description: 'Профессиональный секатор для обрезки',
			image:
				'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300',
		},
		{
			id: 5,
			name: 'Саженец розы',
			price: 899,
			category: 'Растения',
			description: 'Красная роза в горшке',
			image:
				'https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?w=300',
		},
		{
			id: 6,
			name: 'Удобрение универсальное',
			price: 649,
			category: 'Удобрения',
			description: '5 кг, для всех видов растений',
			image:
				'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=300',
		},
	]

	const displayProducts = products.length > 0 ? products : demoProducts

	const filteredProducts = displayProducts.filter(product => {
		const matchesSearch =
			product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			product.description.toLowerCase().includes(searchTerm.toLowerCase())
		const matchesCategory =
			selectedCategory === 'all' || product.category === selectedCategory
		return matchesSearch && matchesCategory
	})

	const categories = [
		'all',
		...new Set(displayProducts.map(p => p.category).filter(Boolean)),
	]

	if (status === 'loading') {
		return <Loader />
	}

	return (
		<div className={styles.productsPage}>
			<div className={styles.pageHeader}>
				<h1>Садовые принадлежности</h1>
				<p>Все для вашего сада и огорода</p>
			</div>

			<div className={styles.filters}>
				<div className={styles.searchBox}>
					<input
						type='text'
						placeholder='Поиск товаров...'
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
						className={styles.searchInput}
					/>
				</div>

				<div className={styles.categoryFilter}>
					<label>Категория:</label>
					<select
						value={selectedCategory}
						onChange={e => setSelectedCategory(e.target.value)}
						className={styles.categorySelect}
					>
						{categories.map(category => (
							<option key={category} value={category}>
								{category === 'all' ? 'Все категории' : category}
							</option>
						))}
					</select>
				</div>
			</div>

			{filteredProducts.length === 0 ? (
				<div className={styles.noResults}>
					<h3>Товары не найдены</h3>
					<p>Попробуйте изменить параметры поиска</p>
				</div>
			) : (
				<>
					<div className={styles.productsCount}>
						Найдено товаров: {filteredProducts.length}
					</div>

					<div className={styles.productsGrid}>
						{filteredProducts.map(product => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				</>
			)}

			{status === 'failed' && (
				<div className={styles.errorMessage}>
					<p>⚠️ Не удалось загрузить товары. Показаны демо-товары.</p>
				</div>
			)}
		</div>
	)
}

export default ProductsPage
