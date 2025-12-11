import React, { useState } from 'react'
import styles from './DebugImage.module.css'

const DebugImage = () => {
	const [status, setStatus] = useState('Проверяем...')

	const testPaths = [
		'/img/hero.jpg',
		'/images/hero.jpg',
		'/public/img/hero.jpg',
		'img/hero.jpg',
		'./img/hero.jpg',
		`${process.env.PUBLIC_URL}/img/hero.jpg`,
	]

	return (
		<div className={styles.debugContainer}>
			<h3>🔍 Отладка картинки</h3>
			<p>
				Статус: <strong>{status}</strong>
			</p>

			<div className={styles.pathsList}>
				{testPaths.map((path, index) => (
					<div key={index} className={styles.pathItem}>
						<img
							src={path}
							alt={`Тест ${index}`}
							className={styles.testImage}
							onLoad={() => setStatus(`✅ Загружена: ${path}`)}
							onError={() => setStatus(`❌ Ошибка: ${path}`)}
						/>
						<code>{path}</code>
					</div>
				))}
			</div>

			<button
				onClick={() =>
					window.open('http://localhost:3000/img/hero.jpg', '_blank')
				}
				className={styles.testButton}
			>
				Открыть картинку в браузере
			</button>
		</div>
	)
}

export default DebugImage
