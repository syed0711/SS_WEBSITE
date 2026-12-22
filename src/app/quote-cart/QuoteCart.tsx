'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { TrashIcon } from '@heroicons/react/24/outline'
import { quoteItems } from '@/data/products'
import { allServices } from '@/data/services'
import { contactErrors, sendEnquiry, SEND_FAILED } from '@/lib/enquiry'
import { whatsappLink } from '@/lib/whatsapp'

type CartItem = {
  id: string
  name: string
  specs: string
  description: string
  /** 0 when the visitor has not given one. */
  quantity: number
  unit: string
  size: string
}

type SavedItem = Pick<CartItem, 'id' | 'quantity' | 'unit' | 'size'>

type Props = {
  /** Product chosen when the page opens; its type is still to be picked. */
  initialProduct?: string
  /** Id of a product type that is in the list when the page opens. */
  initialItemId?: string
  /** Name of the service chosen when the page opens. */
  initialService?: string
}

const products = Array.from(new Set(quoteItems.map((item) => item.category)))
const UNITS = ['pieces', 'metres', 'sq. metres', 'sq. feet', 'rolls', 'kg', 'bags', 'sets']

// Keeps the list while the visitor goes back to add another product.
const CART_KEY = 'quote-cart'

// Id for a product whose type the visitor has not decided on.
const anyType = (product: string) => `any/${product}`

function toCartItem(id: string, saved?: Partial<SavedItem>): CartItem | null {
  const extra = {
    quantity: Math.max(0, Math.floor(Number(saved?.quantity)) || 0),
    unit: UNITS.includes(saved?.unit ?? '') ? saved!.unit! : '',
    size: String(saved?.size ?? '').slice(0, 100),
  }
  const item = quoteItems.find((q) => q.id === id)
  if (item) return { id, name: item.name, specs: item.specs, description: item.description, ...extra }
  const product = products.find((p) => anyType(p) === id)
  return product
    ? { id, name: `${product} - type not decided`, specs: '', description: 'We will help you choose the type.', ...extra }
    : null
}

function readSavedCart(): CartItem[] {
  try {
    const saved: SavedItem[] = JSON.parse(sessionStorage.getItem(CART_KEY) || '[]')
    return saved.map((item) => toCartItem(item.id, item)).filter((item): item is CartItem => item !== null)
  } catch {
    return []
  }
}

const inputClass =
  'w-full h-12 px-4 text-base text-gray-900 bg-white border-2 rounded-lg transition-colors focus:outline-none focus:border-[#2e7d32] focus:ring-2 focus:ring-[#2e7d32]/30'
const border = (error?: string) => (error ? 'border-red-500' : 'border-gray-300 hover:border-[#2e7d32]')
const cardClass = 'bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-sm:p-5'

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}{' '}
        {required ? <span className="text-red-600">*</span> : <span className="font-normal text-gray-500">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

const EMPTY_DETAILS = { name: '', phone: '', email: '', organisation: '', location: '', message: '' }

export default function QuoteCart({ initialProduct = '', initialItemId, initialService }: Props) {
  const initialItem = initialItemId ? toCartItem(initialItemId) : null
  const [need, setNeed] = useState<'supplies' | 'project'>(initialService ? 'project' : 'supplies')
  const [cartItems, setCartItems] = useState<CartItem[]>(initialItem ? [initialItem] : [])
  const [cartLoaded, setCartLoaded] = useState(false)
  const [product, setProduct] = useState(initialItem ? '' : initialProduct)
  const [typeId, setTypeId] = useState('')
  const [project, setProject] = useState({ service: initialService ?? '', area: '', crop: '' })
  const [details, setDetails] = useState(EMPTY_DETAILS)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const sentRef = useRef<HTMLHeadingElement>(null)

  // Bring back the saved list, together with the product this page was opened for.
  useEffect(() => {
    const saved = readSavedCart()
    setCartItems((current) => [...saved, ...current.filter((item) => !saved.some((s) => s.id === item.id))])
    setCartLoaded(true)
  }, [])

  useEffect(() => {
    if (!cartLoaded) return
    try {
      const saved: SavedItem[] = cartItems.map(({ id, quantity, unit, size }) => ({ id, quantity, unit, size }))
      sessionStorage.setItem(CART_KEY, JSON.stringify(saved))
    } catch {
      // Storage can be blocked; the list still works on this page.
    }
  }, [cartItems, cartLoaded])

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  // The product picked in the boxes but not added yet.
  const picked = product ? toCartItem(typeId || anyType(product)) : null
  const withPicked =
    picked && !cartItems.some((item) => item.id === picked.id) ? [...cartItems, picked] : cartItems

  const addPicked = () => {
    setCartItems(withPicked)
    setProduct('')
    setTypeId('')
    setErrors(({ product: _, ...rest }) => rest)
  }

  const changeItem = (id: string, change: Partial<CartItem>) =>
    setCartItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...change } : item)))

  const changeDetails = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setDetails((prev) => ({ ...prev, [name]: value }))
    setErrors(({ [name]: _, ...rest }) => rest)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const items = need === 'supplies' ? withPicked : cartItems

    const found = contactErrors(details)
    if (need === 'supplies' && items.length === 0 && !details.message.trim()) {
      found.product = 'Please choose a product, or write what you need in the message box.'
    }
    setErrors(found)
    const first = ['product', 'name', 'phone', 'email'].find((field) => found[field])
    if (first) {
      setStatus('idle')
      document.getElementById(`quote-${first}`)?.focus()
      return
    }

    setCartItems(items)
    if (need === 'supplies') {
      setProduct('')
      setTypeId('')
    }
    setStatus('sending')
    const sent = await sendEnquiry({
      ...details,
      ...(need === 'project'
        ? { need: project.service || 'Construction or setup, not decided yet', area: project.area, crop: project.crop }
        : { need: 'Supplies' }),
      cartItems: items.map(({ name, specs, size, quantity, unit }) => ({ name, specs, size, quantity, unit })),
      formType: 'Quote Request',
    })
    if (sent) {
      setCartItems([])
      setDetails(EMPTY_DETAILS)
      setProject({ service: '', area: '', crop: '' })
    }
    setStatus(sent ? 'sent' : 'failed')
  }

  if (status === 'sent') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 py-16 max-sm:py-8">
          <div className={`${cardClass} text-center`}>
            <h1 ref={sentRef} tabIndex={-1} className="text-2xl font-bold text-gray-900 focus:outline-none">
              Your quote request has been sent!
            </h1>
            <p className="mt-3 text-gray-600">We will contact you soon with a quotation.</p>
            <div className="mt-6 flex justify-center gap-4 max-sm:flex-col">
              <Link href="/products" className="rounded-lg bg-[#2e7d32] px-6 py-3 font-semibold text-white hover:bg-[#1b5e20]">
                Back to Products
              </Link>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="rounded-lg px-6 py-3 font-semibold text-[#2e7d32] ring-1 ring-inset ring-[#2e7d32] hover:bg-[#e8f5e9]"
              >
                Send Another Request
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const describe = (field: string) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `quote-${field}-error` : undefined,
  })
  const itemReady = initialItem && cartItems.some((item) => item.id === initialItem.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 max-sm:py-6">
        <h1 className="text-4xl max-sm:text-3xl font-bold tracking-tight text-gray-900">Get Quotation</h1>
        <p className="mt-2 text-lg max-sm:text-base text-gray-600">
          Tell us what you need and we will send you a quotation. Only your name and phone number are required.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 max-sm:mt-6 space-y-6">
          <fieldset className={cardClass}>
            <legend className="float-left mb-4 w-full text-xl font-semibold text-gray-900">What do you need?</legend>
            <div className="clear-both grid grid-cols-2 max-sm:grid-cols-1 gap-3">
              {(
                [
                  ['supplies', 'Products and supplies', 'Nets, films, grow bags, fans, drippers and more'],
                  ['project', 'Construction or setup', 'Polyhouse, shade net house, hydroponics, solar dryer and more'],
                ] as const
              ).map(([value, title, text]) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border-2 p-4 transition-colors focus-within:ring-2 focus-within:ring-[#2e7d32]/30 ${
                    need === value ? 'border-[#2e7d32] bg-green-50' : 'border-gray-300 hover:border-[#2e7d32]'
                  }`}
                >
                  <input
                    type="radio"
                    name="need"
                    value={value}
                    checked={need === value}
                    onChange={() => setNeed(value)}
                    className="mt-1 h-4 w-4 flex-none accent-[#2e7d32]"
                  />
                  <span>
                    <span className="block font-semibold text-gray-900">{title}</span>
                    <span className="block text-sm text-gray-600">{text}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {need === 'supplies' ? (
            <section className={cardClass} aria-labelledby="quote-products">
              <h2 id="quote-products" className="text-xl font-semibold text-gray-900">Your Products</h2>

              {(itemReady || (initialProduct && product === initialProduct)) && (
                <p role="status" className="mt-4 rounded-lg border border-green-100 bg-green-50 p-4 text-sm leading-relaxed text-green-800">
                  {itemReady ? (
                    <>
                      <strong>{initialItem.name}</strong> is in your list. Add the size and quantity if you know them.
                    </>
                  ) : (
                    <>
                      <strong>{initialProduct}</strong> is selected. Choose the type and add it to your list.
                    </>
                  )}
                </p>
              )}

              {cartItems.length > 0 && (
                <ul role="list" className="mt-4 space-y-4">
                  {cartItems.map((item) => (
                    <li key={item.id} className="rounded-xl border border-gray-200 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg max-sm:text-base font-medium text-gray-900">{item.name}</h3>
                          <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                          {item.specs && <p className="mt-1 text-sm font-medium text-gray-900">{item.specs}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => setCartItems((prev) => prev.filter((i) => i.id !== item.id))}
                          aria-label={`Remove ${item.name}`}
                          className="-mr-2 -mt-2 flex-none rounded-full p-3 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-[2fr_1fr_1fr] max-sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          aria-label={`Size of ${item.name}`}
                          placeholder="Size needed, e.g. 3 m x 50 m"
                          maxLength={100}
                          value={item.size}
                          onChange={(e) => changeItem(item.id, { size: e.target.value })}
                          className={`${inputClass} ${border()} max-sm:col-span-2`}
                        />
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label={`Quantity of ${item.name}`}
                          placeholder="Quantity"
                          value={item.quantity || ''}
                          onChange={(e) => changeItem(item.id, { quantity: Number(e.target.value.replace(/\D/g, '').slice(0, 9)) })}
                          className={`${inputClass} ${border()}`}
                        />
                        <select
                          aria-label={`Unit of ${item.name}`}
                          value={item.unit}
                          onChange={(e) => changeItem(item.id, { unit: e.target.value })}
                          className={`${inputClass} ${border()}`}
                        >
                          <option value="">Unit</option>
                          {UNITS.map((unit) => (
                            <option key={unit}>{unit}</option>
                          ))}
                        </select>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 grid grid-cols-[1fr_1fr_auto] max-sm:grid-cols-1 items-end gap-4">
                <div>
                  <label htmlFor="quote-product" className="block text-sm font-medium text-gray-700 mb-2">
                    {cartItems.length ? 'Add another product' : 'Product'}
                  </label>
                  <select
                    id="quote-product"
                    value={product}
                    onChange={(e) => {
                      setProduct(e.target.value)
                      setTypeId('')
                      setErrors(({ product: _, ...rest }) => rest)
                    }}
                    {...describe('product')}
                    className={`${inputClass} ${border(errors.product)}`}
                  >
                    <option value="">Choose a product</option>
                    {products.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-type" className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <select
                    id="quote-type"
                    value={typeId}
                    disabled={!product}
                    onChange={(e) => setTypeId(e.target.value)}
                    className={`${inputClass} ${border()} disabled:bg-gray-100 disabled:text-gray-500`}
                  >
                    <option value="">Not sure, please advise</option>
                    {quoteItems
                      .filter((item) => item.category === product)
                      .map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name.replace(`${product} - `, '')}
                        </option>
                      ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={addPicked}
                  disabled={!product}
                  className="h-12 rounded-lg px-6 font-semibold text-[#2e7d32] ring-1 ring-inset ring-[#2e7d32] transition-colors hover:bg-[#e8f5e9] disabled:cursor-not-allowed disabled:text-gray-500 disabled:ring-gray-300 disabled:hover:bg-transparent"
                >
                  Add to List
                </button>
              </div>
              {errors.product && (
                <p id="quote-product-error" className="mt-2 text-sm text-red-700">
                  {errors.product}
                </p>
              )}
            </section>
          ) : (
            <section className={cardClass} aria-labelledby="quote-project">
              <h2 id="quote-project" className="text-xl font-semibold text-gray-900">Your Project</h2>
              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
                <Field id="quote-service" label="Type of work">
                  <select
                    id="quote-service"
                    value={project.service}
                    onChange={(e) => setProject((prev) => ({ ...prev, service: e.target.value }))}
                    className={`${inputClass} ${border()}`}
                  >
                    <option value="">Not sure, please advise</option>
                    {allServices.map((service) => (
                      <option key={service.slug}>{service.name}</option>
                    ))}
                  </select>
                </Field>
                <Field id="quote-area" label="Area">
                  <input
                    id="quote-area"
                    type="text"
                    maxLength={100}
                    placeholder="e.g. 1000 sq. m or 25 cents"
                    value={project.area}
                    onChange={(e) => setProject((prev) => ({ ...prev, area: e.target.value }))}
                    className={`${inputClass} ${border()}`}
                  />
                </Field>
                <Field id="quote-crop" label="Crop or use">
                  <input
                    id="quote-crop"
                    type="text"
                    maxLength={100}
                    placeholder="e.g. cucumber"
                    value={project.crop}
                    onChange={(e) => setProject((prev) => ({ ...prev, crop: e.target.value }))}
                    className={`${inputClass} ${border()}`}
                  />
                </Field>
              </div>
              {cartItems.length > 0 && (
                <p className="mt-4 text-sm text-gray-600">
                  The {cartItems.length === 1 ? 'product' : `${cartItems.length} products`} in your list will be sent with this request.
                </p>
              )}
            </section>
          )}

          <section className={cardClass} aria-labelledby="quote-details">
            <h2 id="quote-details" className="text-xl font-semibold text-gray-900">Your Details</h2>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field id="quote-name" label="Name" required error={errors.name}>
                <input
                  id="quote-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={details.name}
                  onChange={changeDetails}
                  {...describe('name')}
                  className={`${inputClass} ${border(errors.name)}`}
                />
              </Field>
              <Field id="quote-phone" label="Phone number" required error={errors.phone}>
                <input
                  id="quote-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  maxLength={30}
                  required
                  value={details.phone}
                  onChange={changeDetails}
                  {...describe('phone')}
                  className={`${inputClass} ${border(errors.phone)}`}
                />
              </Field>
              <Field id="quote-location" label="Village or town, and district">
                <input
                  id="quote-location"
                  type="text"
                  name="location"
                  autoComplete="address-level2"
                  maxLength={150}
                  value={details.location}
                  onChange={changeDetails}
                  className={`${inputClass} ${border()}`}
                />
              </Field>
              <Field id="quote-email" label="Email" error={errors.email}>
                <input
                  id="quote-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={150}
                  value={details.email}
                  onChange={changeDetails}
                  {...describe('email')}
                  className={`${inputClass} ${border(errors.email)}`}
                />
              </Field>
              <div className="md:col-span-2">
                <Field id="quote-organisation" label="Company or institution">
                  <input
                    id="quote-organisation"
                    type="text"
                    name="organisation"
                    autoComplete="organization"
                    maxLength={150}
                    value={details.organisation}
                    onChange={changeDetails}
                    className={`${inputClass} ${border()}`}
                  />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field id="quote-message" label="Message">
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={3}
                    maxLength={5000}
                    placeholder="Anything else we should know?"
                    value={details.message}
                    onChange={changeDetails}
                    className={`${inputClass} ${border()} h-auto py-3`}
                  />
                </Field>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="mt-6 w-full rounded-lg bg-[#2e7d32] px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-[#1b5e20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7d32] disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending...' : 'Request Quote'}
            </button>
            {status === 'failed' && (
              <div role="alert" className="mt-4 rounded-lg border border-red-300 bg-red-100 px-4 py-3 text-red-700">
                {SEND_FAILED}{' '}
                <a
                  href={whatsappLink(need === 'project' ? project.service || 'a project' : cartItems.map((i) => i.name).join(', ') || undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                >
                  Open WhatsApp
                </a>
              </div>
            )}
          </section>
        </form>
      </main>
    </div>
  )
}
