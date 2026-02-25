import { useEffect, useState } from 'react'
import ProductDetails from '../components/ProductDetails'
import BillingDetails from '../components/BillingDetails'

export default function PriceChecker() {
  useEffect(() => {
    document.title = 'Price Checker'
  }, [])

  const [billingData, setBillingData] = useState(null)

  function handleCalculate(data) {
    setBillingData(data)
  }

  function handleReset() {
    setBillingData(null)
  }

  return (
    <div>
      <h2>Price Checker</h2>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />

      {billingData && <BillingDetails data={billingData} />}
    </div>
  )
}
