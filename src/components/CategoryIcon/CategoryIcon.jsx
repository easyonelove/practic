import React from 'react'
import styles from './CategoryIcon.module.css'

const CategoryIcon = ({ category }) => {
	const getIcon = cat => {
		switch (cat) {
			case 'Инструменты':
				return '🔧'
			case 'Полив':
				return '💧'
			case 'Аксессуары':
				return '🧤'
			case 'Растения':
				return '🌱'
			case 'Удобрения':
				return '🧪'
			case 'Техника':
				return '🔌'
			case 'Мебель':
				return '🪑'
			default:
				return '🌿'
		}
	}

	return <span className={styles.icon}>{getIcon(category)}</span>
}

export default CategoryIcon
