import inventoryReducer, {
  productAdded,
  selectAllProducts,
  selectProductById,
} from '../inventorySlice'

describe('inventorySlice', () => {
  test('productAdded should add a new product entity', () => {
    const initialState = inventoryReducer(undefined, { type: '@@INIT' })

    const product = {
      id: 'prod-new',
      name: 'New Product',
      price: 199.99,
      stock: 25,
      category: 'Analytics',
    }

    const nextState = inventoryReducer(initialState, productAdded(product))

    const rootState = { inventory: nextState }
    const allProducts = selectAllProducts(rootState)
    const fetchedProduct = selectProductById(rootState, product.id)

    expect(allProducts).toHaveLength(1)
    expect(fetchedProduct).toEqual(product)
  })
})
