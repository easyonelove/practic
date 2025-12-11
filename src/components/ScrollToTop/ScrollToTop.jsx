// src/components/ScrollToTop/ScrollToTop.jsx
import React, { useState, useEffect } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import styles from './ScrollToTop.module.css'

const ScrollToTop = () => {
	const [isVisible, setIsVisible] = useState(false)

	useEffect(() => {
		const toggleVisibility = () => {
			if (window.pageYOffset > 300) {
				setIsVisible(true)
			} else {
				setIsVisible(false)
			}
		}

		window.addEventListener('scroll', toggleVisibility)
		return () => window.removeEventListener('scroll', toggleVisibility)
	}, [])

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		})
	}

	return (
		<>
			{isVisible && (
				<button
					onClick={scrollToTop}
					className={styles.scrollToTop}
					aria-label='Наверх'
				>
					<FiArrowUp />
				</button>
			)}
		</>
	)
}

export default ScrollToTop
