import { useState } from 'react'

export default function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [unitPrice, setUnitPrice] = useState('')

  function handleCalculate(e) {
    e.preventDefault()
    const qty = Number(quantity) || 0
    const price = Number(unitPrice) || 0
    onCalculate({ productName, quantity: qty, unitPrice: price })
  }

  function handleReset(e) {
    e && e.preventDefault()
    setProductName('')
    setQuantity('')
    setUnitPrice('')
    onReset && onReset()
  }

  return (
    <form onSubmit={handleCalculate} style={{ marginBottom: 12 }}>
      <div>
        <label>
          Product Name:{' '}
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Quantity:{' '}
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="0"
          />
        </label>
      </div>
      <div>
        <label>
          Unit Price:{' '}
          <input
            type="number"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
            min="0"
            step="0.01"
          />
        </label>
      </div>
      <div style={{ marginTop: 8 }}>
        <button type="submit">Calculate</button>{' '}
        <button type="button" onClick={handleReset} style={{ marginLeft: 8 }}>
          Reset
        </button>
      </div>
    </form>
  )
}
