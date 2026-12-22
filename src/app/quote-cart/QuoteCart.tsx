'use client'

import { useState, useEffect, useRef } from 'react'
import Navbar from '@/components/layout/Navbar'
import { TrashIcon, ChevronDownIcon, BuildingOfficeIcon, UserIcon } from '@heroicons/react/24/outline'
import { quoteItems as allProducts } from '@/data/products'

type CartItem = {
  id: string
  name: string
  specs: string
  description: string
  quantity: number
  category: string
}

// Get unique categories
const categories = Array.from(new Set(allProducts.map(p => p.category)))

type QuoteFormData = {
  name: string
  email: string
  phone: string
  useType: 'personal' | 'business' | ''
  companyName?: string
  companyEmail?: string
  message: string
}

type Props = {
  /** Category chosen when the page opens. */
  initialCategory?: string
  /** Id of a product type that is in the cart when the page opens. */
  initialItemId?: string
}

// Keeps the cart while the visitor goes back to add another product.
const CART_KEY = 'quote-cart'

const toCartItem = (id: string, quantity: number): CartItem | null => {
  const product = allProducts.find(p => p.id === id)
  return product ? { ...product, quantity } : null
}

function readSavedCart(): CartItem[] {
  try {
    const saved: { id: string; quantity: number }[] = JSON.parse(sessionStorage.getItem(CART_KEY) || '[]')
    return saved
      .map(({ id, quantity }) => toCartItem(id, Math.max(1, Math.floor(quantity) || 1)))
      .filter((item): item is CartItem => item !== null)
  } catch {
    return []
  }
}

export default function QuoteCart({ initialCategory = '', initialItemId }: Props) {
  const initialItem = initialItemId ? toCartItem(initialItemId, 1) : null
  const [cartItems, setCartItems] = useState<CartItem[]>(initialItem ? [initialItem] : [])
  const [cartLoaded, setCartLoaded] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory)
  const [selectedProduct, setSelectedProduct] = useState<string>('')
  const [quantity, setQuantity] = useState<string>('1')
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false)
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false)
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    email: '',
    phone: '',
    useType: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [errorFields, setErrorFields] = useState<string[]>([])
  const categoryDropdownRef = useRef<HTMLDivElement>(null)
  const productDropdownRef = useRef<HTMLDivElement>(null)

  // Bring back the saved cart, together with the product this page was opened for.
  useEffect(() => {
    const saved = readSavedCart()
    setCartItems(current => [...saved, ...current.filter(item => !saved.some(s => s.id === item.id))])
    setCartLoaded(true)
  }, [])

  useEffect(() => {
    if (!cartLoaded) return
    try {
      sessionStorage.setItem(CART_KEY, JSON.stringify(cartItems.map(({ id, quantity }) => ({ id, quantity }))))
    } catch {
      // Storage can be blocked; the cart still works on this page.
    }
  }, [cartItems, cartLoaded])

  // Handle click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setIsCategoryDropdownOpen(false)
      }
      if (productDropdownRef.current && !productDropdownRef.current.contains(event.target as Node)) {
        setIsProductDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Get available products (excluding ones already in cart)
  const availableProducts = allProducts.filter(
    product => !cartItems.some(item => item.id === product.id) && 
    (!selectedCategory || product.category === selectedCategory)
  )

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    setSelectedProduct('')
    setIsCategoryDropdownOpen(false)
  }

  const handleAddToCart = () => {
    if (!selectedProduct) return

    const newItem = toCartItem(selectedProduct, Math.max(1, parseInt(quantity) || 1))
    if (!newItem) return

    setCartItems(prev => [...prev, newItem])
    setSelectedProduct('')
    setQuantity('1')
    setIsProductDropdownOpen(false)
  }

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const handleCartQuantityChange = (id: string, value: string) => {
    const digits = value.replace(/\D/g, '')
    // 0 stands for an empty box while the visitor is typing.
    setCartItems(prev => prev.map(item => (item.id === id ? { ...item, quantity: Number(digits) } : item)))
  }

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(e.target.value.replace(/\D/g, ''))
  }

  const stepQuantity = (step: number) => {
    setQuantity(prev => String(Math.max(1, (parseInt(prev) || 0) + step)))
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async () => {
    if (cartItems.length === 0) {
      alert('Please add items to your cart before requesting a quote.')
      return
    }

    // Custom validation for required fields
    const missingFields = []
    if (!formData.name.trim()) missingFields.push('name')
    if (!formData.email.trim()) missingFields.push('email')
    if (!formData.phone.trim()) missingFields.push('phone')
    if (!formData.useType) missingFields.push('useType')
    if (formData.useType === 'business' && (!formData.companyName || !formData.companyEmail)) {
      if (!formData.companyName) missingFields.push('companyName')
      if (!formData.companyEmail) missingFields.push('companyEmail')
    }
    if (missingFields.length > 0) {
      const labels: Record<string, string> = {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        useType: 'Purpose',
        companyName: 'Company Name',
        companyEmail: 'Company Email',
      }
      setError(`Please fill in all required fields: ${missingFields.map(field => labels[field]).join(', ')}.`)
      setErrorFields(missingFields)
      return
    }
    setLoading(true)
    setSuccess(null)
    setError(null)
    setErrorFields([])
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          cartItems: cartItems.map(({ name, specs, quantity }) => ({ name, specs, quantity: quantity || 1 })),
          formType: 'Quote Request',
        }),
      })
      const result = await res.json()
      if (result.success) {
        setSuccess('Your quote request has been submitted!')
        setCartItems([])
        setFormData({
          name: '',
          email: '',
          phone: '',
          useType: '',
          message: ''
        })
      } else {
        setError('We could not send your request. Please try again, or call us on +91 99433 77225.')
      }
    } catch (err) {
      setError('Something went wrong. Please try again, or call us on +91 99433 77225.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 max-sm:py-6">
        <div className="mb-12 max-sm:mb-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">Get Quotation</h1>
          <p className="text-lg text-gray-600">Select products and request a custom quote for your needs.</p>
          {!success && (initialItem ? cartItems.some(item => item.id === initialItem.id) : initialCategory) && (
            <p role="status" className="mt-4 rounded-lg border border-green-100 bg-green-50 p-4 text-sm leading-relaxed text-green-800">
              {initialItem ? (
                <>
                  <strong>{initialItem.name}</strong> is in your cart below. Set the quantity, fill in your details and send your request.
                </>
              ) : (
                <>
                  <strong>{initialCategory}</strong> is selected under Add Products. Choose the type and quantity, then add it to your cart.
                </>
              )}
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-sm:p-5 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 max-sm:mb-4">Quote Request Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Enter your full name"
                className={`w-full h-12 px-4 text-gray-900 border-2 rounded-lg focus:outline-none focus:ring-0 transition-colors ${errorFields.includes('name') ? 'border-red-500' : 'border-gray-200 hover:border-green-500'} ${errorFields.includes('name') ? 'ring-2 ring-red-200' : ''}`}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="example@email.com"
                className={`w-full h-12 px-4 text-gray-900 border-2 rounded-lg focus:outline-none focus:ring-0 transition-colors ${errorFields.includes('email') ? 'border-red-500' : 'border-gray-200 hover:border-green-500'} ${errorFields.includes('email') ? 'ring-2 ring-red-200' : ''}`}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleFormChange}
                placeholder="+91 98765 43210"
                className={`w-full h-12 px-4 text-gray-900 border-2 rounded-lg focus:outline-none focus:ring-0 transition-colors ${errorFields.includes('phone') ? 'border-red-500' : 'border-gray-200 hover:border-green-500'} ${errorFields.includes('phone') ? 'ring-2 ring-red-200' : ''}`}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purpose <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-4 max-sm:gap-2">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, useType: 'personal', companyName: '', companyEmail: '' }))}
                  className={`h-12 flex items-center justify-center gap-2 max-sm:gap-1.5 whitespace-nowrap border-2 rounded-lg transition-colors ${
                    formData.useType === 'personal'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : errorFields.includes('useType') ? 'border-red-500 text-red-700' : 'border-gray-200 hover:border-green-500 text-gray-700'
                  }`}
                >
                  <UserIcon className="w-5 h-5" />
                  Personal Use
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, useType: 'business' }))}
                  className={`h-12 flex items-center justify-center gap-2 max-sm:gap-1.5 whitespace-nowrap border-2 rounded-lg transition-colors ${
                    formData.useType === 'business'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : errorFields.includes('useType') ? 'border-red-500 text-red-700' : 'border-gray-200 hover:border-green-500 text-gray-700'
                  }`}
                >
                  <BuildingOfficeIcon className="w-5 h-5" />
                  Business Use
                </button>
              </div>
            </div>
          </div>

          {formData.useType === 'business' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="companyName"
                  autoComplete="organization"
                  value={formData.companyName || ''}
                  onChange={handleFormChange}
                  placeholder="Enter your company name"
                  className={`w-full h-12 px-4 text-gray-900 border-2 rounded-lg focus:outline-none focus:ring-0 transition-colors ${errorFields.includes('companyName') ? 'border-red-500' : 'border-gray-200 hover:border-green-500'} ${errorFields.includes('companyName') ? 'ring-2 ring-red-200' : ''}`}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="companyEmail"
                  value={formData.companyEmail || ''}
                  onChange={handleFormChange}
                  placeholder="company@example.com"
                  className={`w-full h-12 px-4 text-gray-900 border-2 rounded-lg focus:outline-none focus:ring-0 transition-colors ${errorFields.includes('companyEmail') ? 'border-red-500' : 'border-gray-200 hover:border-green-500'} ${errorFields.includes('companyEmail') ? 'ring-2 ring-red-200' : ''}`}
                  required
                />
              </div>
            </div>
          )}

          <div className="mb-6 max-sm:mb-0">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Requirements or Questions
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleFormChange}
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-0 focus:border-green-500 text-gray-900 transition-colors hover:border-green-500 bg-white"
              placeholder="Tell us about your specific requirements, intended use, or any questions you have about our products..."
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-sm:p-5 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 max-sm:mb-4">Add Products</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <div ref={categoryDropdownRef} className="relative">
                <button
                  type="button"
                  className="w-full h-12 pl-4 pr-10 text-left border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-0 focus:border-green-500 bg-white flex items-center justify-between transition-colors hover:border-green-500"
                  aria-expanded={isCategoryDropdownOpen}
                  onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                >
                  <span className={selectedCategory ? 'text-gray-900' : 'text-gray-500'}>
                    {selectedCategory || 'Choose a category'}
                  </span>
                  <ChevronDownIcon className={`h-6 w-6 text-gray-400 transition-transform ${isCategoryDropdownOpen ? 'transform rotate-180' : ''}`} />
                </button>

                {isCategoryDropdownOpen && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-auto">
                    <button
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100"
                      onClick={() => handleCategorySelect('')}
                    >
                      <span className="text-gray-500">All Categories</span>
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50"
                        onClick={() => handleCategorySelect(category)}
                      >
                        <span className="text-gray-900">{category}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Product
              </label>
              <div ref={productDropdownRef} className="relative">
                <button
                  type="button"
                  className="w-full h-12 pl-4 pr-10 text-left border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-0 focus:border-green-500 bg-white flex items-center justify-between transition-colors hover:border-green-500"
                  aria-expanded={isProductDropdownOpen}
                  onClick={() => setIsProductDropdownOpen(!isProductDropdownOpen)}
                >
                  <span className={selectedProduct ? 'text-gray-900' : 'text-gray-500'}>
                    {selectedProduct 
                      ? allProducts.find(p => p.id === selectedProduct)?.name
                      : 'Choose a product'}
                  </span>
                  <ChevronDownIcon className={`h-6 w-6 text-gray-400 transition-transform ${isProductDropdownOpen ? 'transform rotate-180' : ''}`} />
                </button>

                {isProductDropdownOpen && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-auto">
                    {availableProducts.length === 0 ? (
                      <div className="px-4 py-3 text-gray-500">
                        No products available
                      </div>
                    ) : (
                      availableProducts.map((product) => (
                        <button
                          key={product.id}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-0"
                          onClick={() => {
                            setSelectedProduct(product.id)
                            setIsProductDropdownOpen(false)
                          }}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-medium text-gray-900">{product.name}</div>
                              {product.specs && <div className="text-sm text-gray-600 mt-0.5">{product.specs}</div>}
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-3 flex items-end gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="relative">
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    value={quantity}
                    onChange={handleQuantityChange}
                    onFocus={e => e.target.select()}
                    onBlur={() => setQuantity(prev => String(Math.max(1, parseInt(prev) || 1)))}
                    className="w-full h-12 px-4 max-sm:pr-28 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-0 focus:border-green-500 text-gray-900 transition-colors hover:border-green-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-center bg-white"
                  />
                  <div className="absolute inset-y-0 right-0 flex flex-col max-sm:flex-row-reverse h-full">
                    <button
                      type="button"
                      onClick={() => stepQuantity(1)}
                      aria-label="Increase quantity"
                      className="flex-1 flex items-center justify-center w-10 max-sm:w-12 max-sm:flex-none hover:text-green-500 transition-colors border-l-2 border-gray-200"
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor" 
                        className="w-4 h-4 text-gray-400 hover:text-green-500 transition-colors"
                      >
                        <path fillRule="evenodd" d="M11.47 7.72a.75.75 0 011.06 0l7.5 7.5a.75.75 0 11-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 01-1.06-1.06l7.5-7.5z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <div className="w-10 h-px bg-gray-200 max-sm:hidden"></div>
                    <button
                      type="button"
                      onClick={() => stepQuantity(-1)}
                      aria-label="Decrease quantity"
                      className="flex-1 flex items-center justify-center w-10 max-sm:w-12 max-sm:flex-none hover:text-green-500 transition-colors border-l-2 border-gray-200"
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor" 
                        className="w-4 h-4 text-gray-400 hover:text-green-500 transition-colors"
                      >
                        <path fillRule="evenodd" d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!selectedProduct}
                className="h-12 px-6 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium whitespace-nowrap"
              >
                Add to Cart
              </button>
            </div>
          </div>

          {selectedProduct && (
            <div className="mt-6">
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-green-800 text-sm leading-relaxed">
                  {allProducts.find(p => p.id === selectedProduct)?.description}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-sm:p-5">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 max-sm:mb-4">Cart Items</h2>
          
          {cartItems.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-xl">
              <p className="text-gray-500 text-lg">No items in cart</p>
              <p className="text-gray-400 mt-1">Add products above to request a quote</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex justify-between items-start gap-4 max-sm:flex-col max-sm:gap-2">
                      <div>
                        <h3 className="font-medium text-lg text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.category}</p>
                      </div>
                      <div className="text-right max-sm:text-left">
                        <label className="font-medium text-gray-900 whitespace-nowrap">
                          Qty:{' '}
                          <input
                            type="text"
                            inputMode="numeric"
                            aria-label={`Quantity of ${item.name}`}
                            value={item.quantity || ''}
                            onChange={e => handleCartQuantityChange(item.id, e.target.value)}
                            onFocus={e => e.target.select()}
                            onBlur={() => !item.quantity && handleCartQuantityChange(item.id, '1')}
                            className="h-10 w-20 rounded-lg border-2 border-gray-200 bg-white px-2 text-center text-gray-900 transition-colors hover:border-green-500 focus:border-green-500 focus:outline-none focus:ring-0"
                          />
                        </label>
                        <p className="text-sm text-gray-500">{item.specs}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="ml-4 p-2 max-sm:-mr-2 max-sm:-mt-2 max-sm:ml-1 max-sm:p-3 text-gray-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
              ))}

              <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
                <button
                  onClick={handleSubmit}
                  className="px-8 py-3 max-sm:w-full bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                  disabled={loading}
                >
                  {loading ? 'Requesting...' : 'Request Quote'}
                </button>
              </div>
            </div>
          )}
          {success && <div className="text-green-600 text-center font-semibold mt-2">{success}</div>}
          {error && (
            <div className="w-full flex justify-end">
              <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-2 rounded-lg shadow-sm mt-2 text-center text-base animate-fade-in">
                {error}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
} 