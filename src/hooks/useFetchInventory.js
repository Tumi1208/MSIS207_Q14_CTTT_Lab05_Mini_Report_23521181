import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchInventory, selectAllProducts } from '../store/inventorySlice'

const useFetchInventory = () => {
  const dispatch = useDispatch()
  const products = useSelector(selectAllProducts)
  const status = useSelector((state) => state.inventory.status)
  const error = useSelector((state) => state.inventory.error)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchInventory())
    }
  }, [dispatch, status])

  return { products, status, error }
}

export default useFetchInventory
