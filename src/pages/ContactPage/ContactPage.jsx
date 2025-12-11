import React from 'react'
import { useForm } from 'react-hook-form'
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi'
import styles from './ContactPage.module.css'

const ContactPage = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm()

	const onSubmit = data => {
		console.log('Форма отправлена:', data)
		alert(
			'Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в течение 24 часов.'
		)
	}

	return (
		<div className={styles.contactPage}>
			{/* Hero */}
			<section className={styles.hero}>
				<div className={styles.heroContent}>
					<h1>Свяжитесь с нами</h1>
					<p className={styles.subtitle}>
						Мы всегда рады помочь и ответить на ваши вопросы
					</p>
				</div>
			</section>

			<div className={styles.container}>
				<div className={styles.contactContent}>
					{/* Contact Info */}
					<div className={styles.contactInfo}>
						<h2>Наши контакты</h2>

						<div className={styles.contactItem}>
							<div className={styles.contactIcon}>
								<FiMapPin />
							</div>
							<div className={styles.contactDetails}>
								<h3>Адрес</h3>
								<p>г. Москва, ул. Садовая, д. 42</p>
								<p className={styles.contactNote}>
									Ближайшее метро: "Цветочная"
								</p>
							</div>
						</div>

						<div className={styles.contactItem}>
							<div className={styles.contactIcon}>
								<FiPhone />
							</div>
							<div className={styles.contactDetails}>
								<h3>Телефон</h3>
								<p>+7 (999) 123-45-67</p>
								<p className={styles.contactNote}>Ежедневно с 9:00 до 21:00</p>
							</div>
						</div>

						<div className={styles.contactItem}>
							<div className={styles.contactIcon}>
								<FiMail />
							</div>
							<div className={styles.contactDetails}>
								<h3>Email</h3>
								<p>info@garden.ru</p>
								<p className={styles.contactNote}>
									Отвечаем в течение 24 часов
								</p>
							</div>
						</div>

						<div className={styles.contactItem}>
							<div className={styles.contactIcon}>
								<FiClock />
							</div>
							<div className={styles.contactDetails}>
								<h3>Режим работы</h3>
								<p>Пн-Пт: 9:00 - 20:00</p>
								<p>Сб-Вс: 10:00 - 18:00</p>
							</div>
						</div>
					</div>

					{/* Contact Form */}
					<div className={styles.contactForm}>
						<h2>Написать нам</h2>

						<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
							<div className={styles.formGroup}>
								<label htmlFor='name'>Имя *</label>
								<input
									id='name'
									type='text'
									{...register('name', { required: 'Обязательное поле' })}
									className={errors.name ? styles.errorInput : ''}
									placeholder='Ваше имя'
								/>
								{errors.name && (
									<span className={styles.errorMessage}>
										{errors.name.message}
									</span>
								)}
							</div>

							<div className={styles.formGroup}>
								<label htmlFor='email'>Email *</label>
								<input
									id='email'
									type='email'
									{...register('email', {
										required: 'Обязательное поле',
										pattern: {
											value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
											message: 'Некорректный email',
										},
									})}
									className={errors.email ? styles.errorInput : ''}
									placeholder='your@email.com'
								/>
								{errors.email && (
									<span className={styles.errorMessage}>
										{errors.email.message}
									</span>
								)}
							</div>

							<div className={styles.formGroup}>
								<label htmlFor='phone'>Телефон</label>
								<input
									id='phone'
									type='tel'
									{...register('phone')}
									placeholder='+7 (999) 123-45-67'
								/>
							</div>

							<div className={styles.formGroup}>
								<label htmlFor='subject'>Тема *</label>
								<select
									id='subject'
									{...register('subject', { required: 'Выберите тему' })}
									className={errors.subject ? styles.errorInput : ''}
								>
									<option value=''>Выберите тему</option>
									<option value='question'>Вопрос по товару</option>
									<option value='order'>Вопрос по заказу</option>
									<option value='delivery'>Доставка</option>
									<option value='cooperation'>Сотрудничество</option>
									<option value='other'>Другое</option>
								</select>
								{errors.subject && (
									<span className={styles.errorMessage}>
										{errors.subject.message}
									</span>
								)}
							</div>

							<div className={styles.formGroup}>
								<label htmlFor='message'>Сообщение *</label>
								<textarea
									id='message'
									rows='5'
									{...register('message', {
										required: 'Обязательное поле',
										minLength: { value: 10, message: 'Минимум 10 символов' },
									})}
									className={errors.message ? styles.errorInput : ''}
									placeholder='Ваше сообщение...'
								/>
								{errors.message && (
									<span className={styles.errorMessage}>
										{errors.message.message}
									</span>
								)}
							</div>

							<button type='submit' className={styles.submitButton}>
								<FiSend />
								Отправить сообщение
							</button>
						</form>
					</div>
				</div>

				{/* Map Section */}
				<div className={styles.mapSection}>
					<h2>Мы на карте</h2>
					<div className={styles.mapContainer}>
						<div className={styles.mapPlaceholder}>
							<div className={styles.mapMarker}>📍</div>
							<p>г. Москва, ул. Садовая, д. 42</p>
							<p className={styles.mapNote}>Интерактивная карта</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default ContactPage
