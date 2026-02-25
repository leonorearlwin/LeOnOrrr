export default function BillingDetails({ data }) {
  if (!data) return null

  const { productName, quantity, unitPrice } = data
  const total = Number(quantity) * Number(unitPrice)

  return (
    <div style={{ borderTop: '1px solid #ccc', paddingTop: 12 }}>
      <h3>Billing Details</h3>
      <p>
        <strong>Product:</strong> {productName}
      </p>
      <p>
        <strong>Quantity:</strong> {quantity}
      </p>
      <p>
        <strong>Unit Price:</strong> ₱{unitPrice}
      </p>
      <p>
        <strong>Total:</strong> ₱{total}
      </p>
    </div>
  )
}
