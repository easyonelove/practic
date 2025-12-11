import React from 'react'
import { Link } from 'react-router-dom'
import { FiCalendar, FiUser, FiArrowRight, FiTag } from 'react-icons/fi'
import styles from './BlogPage.module.css'

const blogPosts = [
	{
		id: 1,
		title: 'Как выбрать садовые инструменты для начинающих',
		excerpt:
			'Руководство по подбору основных инструментов для вашего первого сезона в саду.',
		category: 'Советы',
		author: 'Анна Михайлова',
		date: '15 марта 2024',
		readTime: '5 мин',
		imageColor: '#4CAF50',
	},
	{
		id: 2,
		title: '10 растений для тенистого сада',
		excerpt:
			'Подборка растений, которые прекрасно чувствуют себя без прямого солнца.',
		category: 'Растения',
		author: 'Иван Смирнов',
		date: '10 марта 2024',
		readTime: '7 мин',
		imageColor: '#2196F3',
	},
	{
		id: 3,
		title: 'Весенняя подготовка сада: пошаговое руководство',
		excerpt: 'Что нужно сделать в саду ранней весной для успешного сезона.',
		category: 'Уход',
		author: 'Елена Кузнецова',
		date: '5 марта 2024',
		readTime: '8 мин',
		imageColor: '#FF9800',
	},
	{
		id: 4,
		title: 'Экологичные удобрения для вашего огорода',
		excerpt: 'Как сделать натуральные удобрения из подручных средств.',
		category: 'Удобрения',
		author: 'Анна Михайлова',
		date: '28 февраля 2024',
		readTime: '6 мин',
		imageColor: '#795548',
	},
	{
		id: 5,
		title: 'Создаем вертикальный сад на балконе',
		excerpt: 'Идеи и инструкции по созданию мини-сада в городских условиях.',
		category: 'Дизайн',
		author: 'Иван Смирнов',
		date: '20 февраля 2024',
		readTime: '10 мин',
		imageColor: '#9C27B0',
	},
	{
		id: 6,
		title: 'Защита растений от вредителей без химии',
		excerpt: 'Натуральные методы борьбы с садовыми вредителями.',
		category: 'Защита',
		author: 'Елена Кузнецова',
		date: '15 февраля 2024',
		readTime: '9 мин',
		imageColor: '#F44336',
	},
]

const BlogPage = () => {
	return (
		<div className={styles.blogPage}>
			{/* Hero */}
			<section className={styles.hero}>
				<div className={styles.heroContent}>
					<h1>Блог Garden</h1>
					<p className={styles.subtitle}>
						Полезные статьи, советы и новости из мира садоводства
					</p>
				</div>
			</section>

			<div className={styles.container}>
				{/* Featured Post */}
				<div className={styles.featuredPost}>
					<div
						className={styles.featuredImage}
						style={{ backgroundColor: blogPosts[0].imageColor }}
					>
						<div className={styles.featuredBadge}>Главная статья</div>
					</div>
					<div className={styles.featuredContent}>
						<div className={styles.postMeta}>
							<span className={styles.metaItem}>
								<FiTag /> {blogPosts[0].category}
							</span>
							<span className={styles.metaItem}>
								<FiCalendar /> {blogPosts[0].date}
							</span>
							<span className={styles.metaItem}>
								<FiUser /> {blogPosts[0].author}
							</span>
						</div>
						<h2 className={styles.featuredTitle}>{blogPosts[0].title}</h2>
						<p className={styles.featuredExcerpt}>{blogPosts[0].excerpt}</p>
						<Link to={`/blog/${blogPosts[0].id}`} className={styles.readMore}>
							Читать статью <FiArrowRight />
						</Link>
					</div>
				</div>

				{/* Blog Grid */}
				<div className={styles.blogGrid}>
					<h2 className={styles.sectionTitle}>Все статьи</h2>
					<div className={styles.postsGrid}>
						{blogPosts.slice(1).map(post => (
							<article key={post.id} className={styles.postCard}>
								<div
									className={styles.postImage}
									style={{ backgroundColor: post.imageColor }}
								>
									<span className={styles.postCategory}>{post.category}</span>
								</div>
								<div className={styles.postContent}>
									<div className={styles.postMeta}>
										<span className={styles.metaItem}>
											<FiCalendar /> {post.date}
										</span>
										<span className={styles.metaItem}>
											<FiUser /> {post.author}
										</span>
									</div>
									<h3 className={styles.postTitle}>{post.title}</h3>
									<p className={styles.postExcerpt}>{post.excerpt}</p>
									<div className={styles.postFooter}>
										<span className={styles.readTime}>
											{post.readTime} чтения
										</span>
										<Link to={`/blog/${post.id}`} className={styles.readLink}>
											Читать <FiArrowRight />
										</Link>
									</div>
								</div>
							</article>
						))}
					</div>
				</div>

				{/* Newsletter */}
				<div className={styles.newsletter}>
					<div className={styles.newsletterContent}>
						<h2>Подпишитесь на рассылку</h2>
						<p>Получайте полезные статьи и советы по садоводству на email</p>
						<form className={styles.newsletterForm}>
							<input
								type='email'
								placeholder='Ваш email'
								className={styles.newsletterInput}
							/>
							<button type='submit' className={styles.newsletterButton}>
								Подписаться
							</button>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}

export default BlogPage
