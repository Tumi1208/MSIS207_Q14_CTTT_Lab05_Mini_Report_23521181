import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateProduct } from '../store/inventorySlice'
import useFetchInventory from '../hooks/useFetchInventory'
import DataTable from './DataTable'
import Modal from './Modal'
import ProductForm from './ProductForm'

const InventoryTable = () => {
  const dispatch = useDispatch()
  const { products, status, error } = useFetchInventory()

  const [searchTerm, setSearchTerm] = useState('')
  const [deletedIds, setDeletedIds] = useState(() => new Set())
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const [editingProduct, setEditingProduct] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' })

  const handleRequestDelete = useCallback((id) => {
    setPendingDeleteId(id)
  }, [])

  const handleConfirmDelete = useCallback(() => {
    if (!pendingDeleteId) return
    setDeletedIds((prev) => {
      const next = new Set(prev)
      next.add(pendingDeleteId)
      return next
    })
    setPendingDeleteId(null)
  }, [pendingDeleteId])

  const handleCancelDelete = useCallback(() => {
    setPendingDeleteId(null)
  }, [])

  const handleStartEdit = useCallback(
    (productId) => {
      const product = products.find((item) => item.id === productId)
      if (product) {
        setEditingProduct(product)
      }
    },
    [products],
  )

  const handleSubmitEdit = useCallback(
    (updatedProduct) => {
      if (!updatedProduct?.id) return
      dispatch(updateProduct({ id: updatedProduct.id, changes: updatedProduct }))
      setEditingProduct(null)
    },
    [dispatch],
  )

  const handleCancelEdit = useCallback(() => setEditingProduct(null), [])

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return products.filter((product) => {
      if (deletedIds.has(product.id)) return false
      if (!term) return true
      return (
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.id.toLowerCase().includes(term)
      )
    })
  }, [products, searchTerm, deletedIds])

  const sortedProducts = useMemo(() => {
    if (!sortConfig.key) return filteredProducts
    const sorted = [...filteredProducts].sort((a, b) => {
      const { key, direction } = sortConfig
      const first = a[key]
      const second = b[key]
      if (first == null || second == null) return 0
      const isString = typeof first === 'string' || typeof second === 'string'
      let comparison = 0
      if (isString) {
        comparison = String(first).localeCompare(String(second))
      } else {
        comparison = Number(first) - Number(second)
      }
      return direction === 'ascending' ? comparison : -comparison
    })
    return sorted
  }, [filteredProducts, sortConfig])

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / itemsPerPage))
  const currentPageSafe = Math.min(currentPage, totalPages)
  const currentItems = useMemo(() => {
    const start = (currentPageSafe - 1) * itemsPerPage
    return sortedProducts.slice(start, start + itemsPerPage)
  }, [sortedProducts, currentPageSafe, itemsPerPage])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, itemsPerPage])

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const handleSort = useCallback((key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'ascending' ? 'descending' : 'ascending' }
      }
      return { key, direction: 'ascending' }
    })
  }, [])

  const renderSortableHeader = useCallback(
    (label, key) => {
      const direction = sortConfig.key === key ? sortConfig.direction : null
      const indicator = direction === 'ascending' ? '▲' : direction === 'descending' ? '▼' : ''
      return (
        <button type="button" className="sortable-header" onClick={() => handleSort(key)}>
          {label} {indicator}
        </button>
      )
    },
    [handleSort, sortConfig],
  )

  return (
    <div className="card inventory-card">
      <header className="inventory-header">
        <div>
          <h2>Inventory</h2>
          <p className="muted">5,000 products with memoized filtering.</p>
        </div>
        <input
          type="search"
          placeholder="Search products or categories"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </header>

      {status === 'loading' && <p className="muted">Loading inventory...</p>}
      {status === 'failed' && <p className="error">Error: {error}</p>}

      {status === 'succeeded' && (
        <DataTable data={currentItems}>
          <DataTable.Column header={renderSortableHeader('ID', 'id')} field="id" />
          <DataTable.Column header={renderSortableHeader('Name', 'name')} field="name" />
          <DataTable.Column
            header={renderSortableHeader('Price', 'price')}
            field="price"
            render={(row) => `$${row.price.toFixed(2)}`}
          />
          <DataTable.Column header={renderSortableHeader('Stock', 'stock')} field="stock" />
          <DataTable.Column header={renderSortableHeader('Category', 'category')} field="category" />
          <DataTable.Column
            header="Actions"
            field="actions"
            render={(row) => (
              <div className="action-buttons">
                <button type="button" className="ghost" onClick={() => handleStartEdit(row.id)}>
                  Edit
                </button>
                <button type="button" className="ghost" onClick={() => handleRequestDelete(row.id)}>
                  Delete
                </button>
              </div>
            )}
          />
        </DataTable>
      )}

      <Modal
        isOpen={Boolean(pendingDeleteId)}
        title="Delete Confirmation"
        onClose={handleCancelDelete}
        actions={
          <>
            <button type="button" className="ghost" onClick={handleCancelDelete}>
              Cancel
            </button>
            <button type="button" onClick={handleConfirmDelete}>
              Confirm Delete
            </button>
          </>
        }
      >
        <p>Are you sure you want to delete product {pendingDeleteId}?</p>
      </Modal>

      <Modal
        isOpen={Boolean(editingProduct)}
        title="Edit Product"
        onClose={handleCancelEdit}
        actions={null}
      >
        <ProductForm product={editingProduct} onSubmit={handleSubmitEdit} onCancel={handleCancelEdit} />
      </Modal>

      {status === 'succeeded' && (
        <div className="pagination">
          <div className="pagination-info">
            Page {currentPageSafe} of {totalPages}
          </div>
          <div className="pagination-controls">
            <button type="button" className="ghost" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPageSafe === 1}>
              Prev
            </button>
            <button
              type="button"
              className="ghost"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPageSafe === totalPages}
            >
              Next
            </button>
            <label className="pagination-size">
              Per page
              <select value={itemsPerPage} onChange={(e) => setItemsPerPage(Number(e.target.value))}>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </label>
          </div>
        </div>
      )}
    </div>
  )
}

export default InventoryTable
