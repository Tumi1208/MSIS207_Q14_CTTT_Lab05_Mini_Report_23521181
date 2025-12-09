import { useEffect, useState } from 'react'

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const [name, setName] = useState(product?.name ?? '')
  const [price, setPrice] = useState(product?.price ?? '')
  const [category, setCategory] = useState(product?.category ?? '')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setName(product?.name ?? '')
    setPrice(product?.price ?? '')
    setCategory(product?.category ?? '')
  }, [product])

  const validate = () => {
    const nextErrors = {}
    if (!name.trim()) nextErrors.name = 'Name is required'
    if (price === '' || Number.isNaN(Number(price))) nextErrors.price = 'Valid price is required'
    if (!category.trim()) nextErrors.category = 'Category is required'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      ...product,
      name: name.trim(),
      price: Number(price),
      category: category.trim(),
    })
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label htmlFor="product-name">Name</label>
      <input
        id="product-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter product name"
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="product-price">Price</label>
      <input
        id="product-price"
        type="number"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Enter price"
      />
      {errors.price && <p className="error">{errors.price}</p>}

      <label htmlFor="product-category">Category</label>
      <input
        id="product-category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter category"
      />
      {errors.category && <p className="error">{errors.category}</p>}

      <div className="modal-actions">
        <button type="button" className="ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit">Save</button>
      </div>
    </form>
  )
}

export default ProductForm
