import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit'

const inventoryAdapter = createEntityAdapter()

const categories = ['Analytics', 'CRM', 'Automation', 'Support', 'Data']

export const generateMockProducts = () =>
  Array.from({ length: 5000 }, (_, index) => {
    const id = `prod-${index + 1}`
    const category = categories[index % categories.length]
    const price = ((index % 150) + 20) * 1.5
    const stock = (index * 7) % 250

    return {
      id,
      name: `Product ${index + 1}`,
      price,
      stock,
      category,
    }
  })

export const fetchInventory = createAsyncThunk('inventory/fetchInventory', async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return generateMockProducts()
})

const initialState = inventoryAdapter.getInitialState({
  status: 'idle',
  error: null,
})

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    productAdded: inventoryAdapter.addOne,
    updateProduct: inventoryAdapter.updateOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.status = 'succeeded'
        inventoryAdapter.setAll(state, action.payload)
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Failed to fetch inventory'
      })
  },
})

export const { productAdded, updateProduct } = inventorySlice.actions
export const inventoryReducer = inventorySlice.reducer

export const { selectAll: selectAllProducts, selectById: selectProductById, selectIds: selectProductIds } =
  inventoryAdapter.getSelectors((state) => state.inventory)

export const selectInventoryTotalValue = createSelector([selectAllProducts], (items) =>
  items.reduce((sum, product) => sum + Number(product.price || 0) * Number(product.stock || 0), 0),
)

export default inventoryReducer
