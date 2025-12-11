import React from 'react'
import {
	FiInstagram,
	FiFacebook,
	FiTwitter,
	FiMail,
	FiPhone,
} from 'react-icons/fi'
import styles from './Footer.module.css'

const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.footerContent}>
					<div className={styles.brand}>
						<div className={styles.logo}>🌿 Garden</div>
						<p className={styles.tagline}>
							Современные решения для вашего сада
						</p>
					</div>

					<div className={styles.links}>
						<h4>Навигация</h4>
						<a href='/'>Главная</a>
						<a href='/products'>Каталог</a>
						<a href='/cart'>Корзина</a>
					</div>

					<div className={styles.contact}>
						<h4>Контакты</h4>
						<div className={styles.contactItem}>
							<FiPhone />
							<span>+7 (999) 123-45-67</span>
						</div>
						<div className={styles.contactItem}>
							<FiMail />
							<span>hello@garden.ru</span>
						</div>
					</div>

					<div className={styles.social}>
						<h4>Соцсети</h4>
						<div className={styles.socialIcons}>
							// eslint-disable-next-line jsx-a11y/anchor-is-valid
							<a href='#'>
								<FiInstagram />
							</a>
							<a href='#'>
								<FiFacebook />
							</a>
							<a href='#'>
								<FiTwitter />
							</a>
						</div>
					</div>
				</div>

				<div className={styles.footerBottom}>
					<p>© {new Date().getFullYear()} Garden. Все права защищены.</p>
					<p>Учебный проект</p>
				</div>
			</div>
		</footer>
	)
}

export default Footer
