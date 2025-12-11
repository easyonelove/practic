import React from 'react'
import { FiUsers, FiAward, FiTruck, FiShield } from 'react-icons/fi'
import styles from './AboutPage.module.css'

const AboutPage = () => {
	return (
		<div className={styles.aboutPage}>
			{/* Hero Section */}
			<section className={styles.hero}>
				<div className={styles.heroContent}>
					<h1>О компании Garden</h1>
					<p className={styles.subtitle}>
						Мы создаем удобные инструменты для любителей и профессионалов
						садоводства
					</p>
				</div>
			</section>

			{/* Mission */}
			<section className={styles.mission}>
				<div className={styles.container}>
					<h2>Наша миссия</h2>
					<p className={styles.missionText}>
						Сделать садоводство доступным, удобным и приятным для каждого. Мы
						тщательно отбираем каждый товар в нашем каталоге, чтобы вы могли
						сосредоточиться на самом главном — создании прекрасного сада.
					</p>
				</div>
			</section>

			{/* Values */}
			<section className={styles.values}>
				<div className={styles.container}>
					<h2>Наши ценности</h2>
					<div className={styles.valuesGrid}>
						<div className={styles.valueCard}>
							<div className={styles.valueIcon}>
								<FiAward />
							</div>
							<h3>Качество</h3>
							<p>Только проверенные бренды и материалы</p>
						</div>
						<div className={styles.valueCard}>
							<div className={styles.valueIcon}>
								<FiUsers />
							</div>
							<h3>Клиенты</h3>
							<p>Ваше удовлетворение — наш главный приоритет</p>
						</div>
						<div className={styles.valueCard}>
							<div className={styles.valueIcon}>
								<FiTruck />
							</div>
							<h3>Надежность</h3>
							<p>Своевременная доставка и гарантия на товары</p>
						</div>
						<div className={styles.valueCard}>
							<div className={styles.valueIcon}>
								<FiShield />
							</div>
							<h3>Безопасность</h3>
							<p>Экологичные и безопасные материалы</p>
						</div>
					</div>
				</div>
			</section>

			{/* Stats */}
			<section className={styles.stats}>
				<div className={styles.container}>
					<div className={styles.statsGrid}>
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
						<div className={styles.stat}>
							<div className={styles.statNumber}>24/7</div>
							<div className={styles.statLabel}>поддержка</div>
						</div>
					</div>
				</div>
			</section>

			{/* Team */}
			<section className={styles.team}>
				<div className={styles.container}>
					<h2>Наша команда</h2>
					<div className={styles.teamGrid}>
						<div className={styles.teamMember}>
							<div className={styles.memberAvatar}>АМ</div>
							<h3>Анна Михайлова</h3>
							<p className={styles.memberRole}>Основатель, агроном</p>
						</div>
						<div className={styles.teamMember}>
							<div className={styles.memberAvatar}>ИС</div>
							<h3>Иван Смирнов</h3>
							<p className={styles.memberRole}>Технический директор</p>
						</div>
						<div className={styles.teamMember}>
							<div className={styles.memberAvatar}>ЕК</div>
							<h3>Елена Кузнецова</h3>
							<p className={styles.memberRole}>Менеджер по закупкам</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default AboutPage
