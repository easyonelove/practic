import React from 'react'
import { useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import styles from './CheckoutPage.module.css'

const CheckoutPage = () => {
	const { items, total } = useSelector(state => state.cart)
	const navigate = useNavigate()

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm()

	const onSubmit = data => {
		console.log('Данные заказа:', data)
		alert('🎉 Заказ успешно оформлен! Спасибо за покупку!')
		// Здесь обычно отправка данных на сервер
		navigate('/')
	}

	if (items.length === 0) {
		return (
			<div className={styles.emptyCartMessage}>
				<h2>Корзина пуста</h2>
				<p>Добавьте товары перед оформлением заказа</p>
				<button onClick={() => navigate('/products')}>Перейти к товарам</button>
			</div>
		)
	}

	return (
		<div className={styles.checkoutPage}>
			<h1>Оформление заказа</h1>

			<div className={styles.checkoutContent}>
				<div className={styles.formSection}>
					<h2>Данные покупателя</h2>

					<form
						onSubmit={handleSubmit(onSubmit)}
						className={styles.checkoutForm}
					>
						<div className={styles.formGroup}>
							<label>Фамилия Имя Отчество *</label>
							<input
								type='text'
								{...register('fullName', {
									required: 'Обязательное поле',
									minLength: { value: 2, message: 'Минимум 2 символа' },
								})}
								className={errors.fullName ? styles.errorInput : ''}
							/>
							{errors.fullName && (
								<span className={styles.errorMessage}>
									{errors.fullName.message}
								</span>
							)}
						</div>

						<div className={styles.formRow}>
							<div className={styles.formGroup}>
								<label>Телефон *</label>
								<input
									type='tel'
									{...register('phone', {
										required: 'Обязательное поле',
										pattern: {
											value: /^\+?[1-9]\d{10}$/,
											message: 'Введите корректный номер',
										},
									})}
									placeholder='+7XXXXXXXXXX'
									className={errors.phone ? styles.errorInput : ''}
								/>
								{errors.phone && (
									<span className={styles.errorMessage}>
										{errors.phone.message}
									</span>
								)}
							</div>

							<div className={styles.formGroup}>
								<label>Email</label>
								<input
									type='email'
									{...register('email', {
										pattern: {
											value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
											message: 'Введите корректный email',
										},
									})}
									className={errors.email ? styles.errorInput : ''}
								/>
								{errors.email && (
									<span className={styles.errorMessage}>
										{errors.email.message}
									</span>
								)}
							</div>
						</div>

						<div className={styles.formGroup}>
							<label>Адрес доставки *</label>
							<input
								type='text'
								{...register('address', {
									required: 'Обязательное поле',
									minLength: { value: 5, message: 'Минимум 5 символов' },
								})}
								className={errors.address ? styles.errorInput : ''}
							/>
							{errors.address && (
								<span className={styles.errorMessage}>
									{errors.address.message}
								</span>
							)}
						</div>

						<div className={styles.formGroup}>
							<label>Комментарий к заказу</label>
							<textarea
								rows='4'
								{...register('comment')}
								placeholder='Особые пожелания к доставке...'
							/>
						</div>

						<div className={styles.formGroup}>
							<label>Способ оплаты</label>
							<select
								{...register('paymentMethod')}
								className={styles.paymentSelect}
							>
								<option value='card'>Банковская карта</option>
								<option value='cash'>Наличные при получении</option>
								<option value='online'>Онлайн оплата</option>
							</select>
						</div>

						<button type='submit' className={styles.submitButton}>
							Подтвердить заказ
						</button>
					</form>
				</div>

				<div className={styles.orderSummary}>
					<h2>Ваш заказ</h2>

					<div className={styles.orderItems}>
						{items.map(item => (
							<div key={item.id} className={styles.orderItem}>
								<div className={styles.orderItemInfo}>
									<span className={styles.orderItemName}>{item.name}</span>
									<span className={styles.orderItemQuantity}>
										×{item.quantity}
									</span>
								</div>
								<span className={styles.orderItemPrice}>
									{item.price * item.quantity} ₽
								</span>
							</div>
						))}
					</div>

					<div className={styles.summaryDetails}>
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
							<span>К оплате</span>
							<span className={styles.totalAmount}>{total} ₽</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default CheckoutPage
