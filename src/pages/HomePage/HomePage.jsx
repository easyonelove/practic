import {
	FiArrowRight,
	FiCheck,
	FiShield,
	FiStar,
	FiTruck,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import styles from './HomePage.module.css'

const demoProducts = [
	{
		id: 1,
		name: 'Садовые грабли',
		price: 1299,
		category: 'Инструменты',
		description: 'Прочные грабли для уборки листьев',
		imageColor: '#4CAF50',
	},
	{
		id: 2,
		name: 'Лейка садовая',
		price: 799,
		category: 'Полив',
		description: 'Металлическая лейка объемом 5 литров',
		imageColor: '#2196F3',
	},
	{
		id: 3,
		name: 'Садовые перчатки',
		price: 499,
		category: 'Аксессуары',
		description: 'Прочные кожаные перчатки',
		imageColor: '#FF9800',
	},
	{
		id: 4,
		name: 'Секатор',
		price: 1599,
		category: 'Инструменты',
		description: 'Острый секатор для обрезки веток',
		imageColor: '#9C27B0',
	},
	{
		id: 5,
		name: 'Саженец розы',
		price: 899,
		category: 'Растения',
		description: 'Красная роза в горшке',
		imageColor: '#E91E63',
	},
	{
		id: 6,
		name: 'Удобрение',
		price: 649,
		category: 'Удобрения',
		description: '5 кг удобрения для растений',
		imageColor: '#795548',
	},
]

const HomePage = () => {
	const featuredProducts = demoProducts

	return (
		<div className={styles.homePage}>
			{/* Hero Section */}

			<section id='hero' className={styles.hero}>
				<div className={styles.heroBackground}>
					<div className={styles.heroOverlay}></div>
					<img
						src='/garden-shop-quick/public/images/hero.jpg'
						alt='Красивый сад с растениями'
						className={styles.heroImage}
						onError={e => {
							console.log('Картинка не загрузилась, используем фоллбэк')
							e.target.style.display = 'none'
							e.target.parentElement.style.background =
								'linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)'
						}}
						onLoad={() => console.log('Картинка успешно загружена!')}
					/>
				</div>

				<div className={styles.heroContent}>
					<h1 className={styles.heroTitle}>
						Современные решения
						<span className={styles.highlight}> для вашего сада</span>
					</h1>
					<p className={styles.heroSubtitle}>
						Качественные инструменты и аксессуары для создания идеального
						пространства
					</p>
					<div className={styles.heroButtons}>
						<a href='#products' className={styles.primaryButton}>
							Смотреть каталог
							<FiArrowRight />
						</a>
						<Link to='/cart' className={styles.secondaryButton}>
							Перейти в корзину
						</Link>
					</div>
				</div>
			</section>

			{/* Features */}
			<section id='features' className={styles.features}>
				<div className={styles.container}>
					<h2 className={styles.sectionTitle}>Почему выбирают нас</h2>
					<div className={styles.featuresGrid}>
						<div className={styles.feature}>
							<div className={styles.featureIcon}>
								<FiTruck />
							</div>
							<h3>Быстрая доставка</h3>
							<p>Доставляем за 1-2 дня по всей России</p>
						</div>
						<div className={styles.feature}>
							<div className={styles.featureIcon}>
								<FiCheck />
							</div>
							<h3>Гарантия качества</h3>
							<p>Все товары проходят проверку</p>
						</div>
						<div className={styles.feature}>
							<div className={styles.featureIcon}>
								<FiShield />
							</div>
							<h3>Экспертная поддержка</h3>
							<p>Поможем с выбором товаров</p>
						</div>
						<div className={styles.feature}>
							<div className={styles.featureIcon}>
								<FiStar />
							</div>
							<h3>Лучшие отзывы</h3>
							<p>Рейтинг 4.9/5 по отзывам клиентов</p>
						</div>
					</div>
				</div>
			</section>
			{/* Featured Products */}
			<section id='products' className={styles.products}>
				<div className={styles.container}>
					<div className={styles.sectionHeader}>
						<h2 className={styles.sectionTitle}>Популярные товары</h2>
						<Link to='/products' className={styles.viewAll}>
							Смотреть все <FiArrowRight />
						</Link>
					</div>
					<div className={styles.productsGrid}>
						{featuredProducts.map(product => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				</div>
			</section>
			{/* Categories */}
			<section id='categories' className={styles.categories}>
				<div className={styles.container}>
					<h2 className={styles.sectionTitle}>Категории товаров</h2>
					<div className={styles.categoriesGrid}>
						<a
							href='/products?category=Инструменты'
							className={styles.categoryCard}
						>
							<div className={styles.categoryIcon}>🔧</div>
							<h3>Инструменты</h3>
							<p>Грабли, лопаты, секаторы</p>
						</a>
						<a href='/products?category=Полив' className={styles.categoryCard}>
							<div className={styles.categoryIcon}>💧</div>
							<h3>Полив</h3>
							<p>Лейки, шланги, системы полива</p>
						</a>
						<a
							href='/products?category=Растения'
							className={styles.categoryCard}
						>
							<div className={styles.categoryIcon}>🌱</div>
							<h3>Растения</h3>
							<p>Саженцы, семена, цветы</p>
						</a>
						<a
							href='/products?category=Аксессуары'
							className={styles.categoryCard}
						>
							<div className={styles.categoryIcon}>🧤</div>
							<h3>Аксессуары</h3>
							<p>Перчатки, горшки, декор</p>
						</a>
					</div>
				</div>
			</section>
			{/* Testimonials */}
			<section id='testimonials' className={styles.testimonials}>
				<div className={styles.container}>
					<h2 className={styles.sectionTitle}>Отзывы клиентов</h2>
					<div className={styles.testimonialsGrid}>
						<div className={styles.testimonial}>
							<div className={styles.testimonialContent}>
								"Отличный магазин! Заказываю уже третий раз, всегда быстрая
								доставка и качественные товары."
							</div>
							<div className={styles.testimonialAuthor}>
								<div className={styles.authorAvatar}>АИ</div>
								<div>
									<h4>Анна Иванова</h4>
									<p>Москва</p>
								</div>
							</div>
						</div>
						<div className={styles.testimonial}>
							<div className={styles.testimonialContent}>
								"Понравился большой выбор садовых инструментов. Консультанты
								помогли выбрать всё необходимое."
							</div>
							<div className={styles.testimonialAuthor}>
								<div className={styles.authorAvatar}>ПС</div>
								<div>
									<h4>Петр Сидоров</h4>
									<p>Санкт-Петербург</p>
								</div>
							</div>
						</div>
						<div className={styles.testimonial}>
							<div className={styles.testimonialContent}>
								"Заказала розы для сада - приехали в отличном состоянии. Буду
								рекомендовать друзьям!"
							</div>
							<div className={styles.testimonialAuthor}>
								<div className={styles.authorAvatar}>ЕК</div>
								<div>
									<h4>Елена Кузнецова</h4>
									<p>Казань</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			{/* CTA */}
			<section id='cta' className={styles.cta}>
				<div className={styles.container}>
					<div className={styles.ctaContent}>
						<h2>Готовы начать?</h2>
						<p>Выберите товары для своего сада прямо сейчас</p>
						<div className={styles.ctaButtons}>
							<a href='#products' className={styles.ctaButton}>
								Смотреть товары
							</a>
							<Link to='/contact' className={styles.ctaButtonOutline}>
								Задать вопрос
							</Link>
						</div>
					</div>
				</div>
			</section>
			{/* About Preview */}
			<section id='about' className={styles.about}>
				<div className={styles.container}>
					<div className={styles.aboutContent}>
						<div className={styles.aboutText}>
							<h2>О компании Garden</h2>
							<p>
								Мы создаем удобные инструменты для любителей и профессионалов
								садоводства. Наша миссия - сделать садоводство доступным,
								удобным и приятным для каждого.
							</p>
							<a href='#contact' className={styles.learnMore}>
								Узнать больше <FiArrowRight />
							</a>
						</div>
						<div className={styles.aboutStats}>
							<div className={styles.stat}>
								<div className={styles.statNumber}>5+</div>
								<div className={styles.statLabel}>лет на рынке</div>
							</div>
							<div className={styles.stat}>
								<div className={styles.statNumber}>1000+</div>
								<div className={styles.statLabel}>довольных клиентов</div>
							</div>
							<div className={styles.stat}>
								<div className={styles.statNumber}>500+</div>
								<div className={styles.statLabel}>товаров в каталоге</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default HomePage
