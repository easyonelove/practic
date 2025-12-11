import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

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
		description: 'Металлическая лейка 5 литров',
		image: '/garden-shop-quick/public/images/img2.jpeg',
	},
	{
		id: 3,
		name: 'Садовые перчатки',
		price: 499,
		category: 'Аксессуары',
		description: 'Кожаные перчатки для работы',
		image: '/garden-shop-quick/public/images/img3.jpeg',
	},
	{
		id: 4,
		name: 'Секатор',
		price: 1599,
		category: 'Инструменты',
		description: 'Профессиональный секатор',
		image: '/garden-shop-quick/public/images/img4.jpeg',
	},
	{
		id: 5,
		name: 'Роза красная',
		price: 899,
		category: 'Растения',
		description: 'Саженец розы в горшке',
		image: '/garden-shop-quick/public/images/img5.jpeg',
	},
	{
		id: 6,
		name: 'Удобрение 5кг',
		price: 649,
		category: 'Удобрения',
		description: 'Для всех видов растений',
		image: '/garden-shop-quick/public/images/img6.jpg',
	},
	{
		id: 7,
		name: 'Газонокосилка',
		price: 8999,
		category: 'Техника',
		description: 'Электрическая газонокосилка',
		image: '/garden-shop-quick/public/images/img7.jpg',
	},
	{
		id: 8,
		name: 'Шланг 20м',
		price: 1299,
		category: 'Полив',
		description: 'Гибкий шланг для полива',
		image: '/garden-shop-quick/public/images/img8.jpg',
	},
]

export const fetchProducts = createAsyncThunk(
	'products/fetchProducts',
	async (_, { rejectWithValue }) => {
		try {
			const response = await fetch('http://localhost:3001/api/products')
			if (!response.ok) throw new Error('API недоступен')
			const data = await response.json()
			return data
		} catch (error) {
			console.log('Использую демо-данные')
			return demoProducts
		}
	}
)

const productsSlice = createSlice({
	name: 'products',
	initialState: {
		items: demoProducts,
		status: 'idle',
		error: null,
	},
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchProducts.pending, state => {
				state.status = 'loading'
			})
			.addCase(fetchProducts.fulfilled, (state, action) => {
				state.status = 'succeeded'
				if (Array.isArray(action.payload) && action.payload.length > 0) {
					state.items = action.payload
				}
			})
			.addCase(fetchProducts.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.error.message
			})
	},
})

export default productsSlice.reducer
