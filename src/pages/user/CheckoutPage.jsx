import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, subtotal, clearCart } = useCart()
  const { addToast } = useToast()

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    email: '',
  })
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [otpInput, setOtpInput] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)

  const handleInputChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const sendOtp = () => {
    if (!form.email) {
      addToast('Enter email to receive OTP.', 'error')
      return
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000))
    setGeneratedOtp(otp)
    setOtpSent(true)
    setOtpVerified(false)
    addToast(`Demo OTP sent: ${otp}`, 'info')
  }

  const verifyOtp = () => {
    if (otpInput === generatedOtp && otpInput.length === 6) {
      setOtpVerified(true)
      addToast('Email verified successfully.', 'success')
      return
    }
    setOtpVerified(false)
    addToast('Invalid OTP. Please try again.', 'error')
  }

  const handlePayment = async () => {
    if (cart.length === 0) {
      addToast('Your cart is empty.', 'error')
      return
    }

    if (!otpVerified) {
      addToast('Verify email with OTP before payment.', 'error')
      return
    }

    if (!form.fullName || !form.phone || !form.addressLine || !form.city || !form.state || !form.pincode) {
      addToast('Please fill complete address details.', 'error')
      return
    }

    const loaded = await loadRazorpayScript()
    if (!loaded) {
      addToast('Unable to load Razorpay script. Check internet connection.', 'error')
      return
    }

    const options = {
      key: 'rzp_test_1DP5mmOlF5G5ag',
      amount: Math.round(subtotal * 100),
      currency: 'INR',
      name: 'Alfa Uniforms',
      description: 'Medical Uniforms Order',
      handler: () => {
        clearCart()
        addToast('Payment successful. Order placed.', 'success')
        navigate('/')
      },
      prefill: {
        name: form.fullName,
        email: form.email,
        contact: form.phone,
      },
      notes: {
        address: `${form.addressLine}, ${form.city}, ${form.state}, ${form.pincode}`,
      },
      theme: { color: '#0f172a' },
    }

    const razorpay = new window.Razorpay(options)
    razorpay.open()
  }

  return (
    <div className='mx-auto max-w-7xl px-4 py-6 sm:px-6'>
      <section className='rounded-3xl border border-slate-200 bg-white p-6 sm:p-8'>
        <div className='mb-5 flex flex-wrap items-center justify-between gap-2'>
          <div>
            <h1 className='text-3xl font-bold'>Checkout</h1>
            <p className='text-sm text-slate-500'>
              Address, email verification, and payment
            </p>
          </div>
          <Link
            to='/cart'
            className='rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-50'
          >
            Back to Cart
          </Link>
        </div>

        <div className='grid gap-5 lg:grid-cols-[1fr_320px]'>
          <div className='space-y-5'>
            <article className='rounded-2xl border border-slate-200 p-4'>
              <h2 className='text-lg font-semibold'>Address Form</h2>
              <div className='mt-3 grid gap-3 sm:grid-cols-2'>
                <input
                  placeholder='Full Name'
                  value={form.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                />
                <input
                  placeholder='Phone Number'
                  value={form.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                />
                <input
                  placeholder='Address Line'
                  value={form.addressLine}
                  onChange={(e) => handleInputChange('addressLine', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none sm:col-span-2'
                />
                <input
                  placeholder='City'
                  value={form.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                />
                <input
                  placeholder='State'
                  value={form.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                />
                <input
                  placeholder='Pincode'
                  value={form.pincode}
                  onChange={(e) => handleInputChange('pincode', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                />
              </div>
            </article>

            <article className='rounded-2xl border border-slate-200 p-4'>
              <h2 className='text-lg font-semibold'>Email (OTP verification)</h2>
              <div className='mt-3 grid gap-3 sm:grid-cols-[1fr_auto]'>
                <input
                  type='email'
                  placeholder='Email'
                  value={form.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                />
                <button
                  onClick={sendOtp}
                  className='rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800'
                >
                  Send OTP
                </button>
              </div>

              {otpSent && (
                <div className='mt-3 grid gap-3 sm:grid-cols-[1fr_auto]'>
                  <input
                    placeholder='Enter 6-digit OTP'
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className='rounded-lg border border-slate-200 px-3 py-2 text-sm transition-all duration-200 focus:border-slate-400 focus:outline-none'
                  />
                  <button
                    onClick={verifyOtp}
                    className='rounded-lg border border-slate-900 px-4 py-2 text-sm font-semibold text-slate-900 transition-all duration-200 hover:bg-slate-100'
                  >
                    Verify OTP
                  </button>
                </div>
              )}
              {otpVerified && (
                <p className='mt-2 text-sm font-medium text-emerald-700'>Verified</p>
              )}
            </article>
          </div>

          <aside className='h-fit rounded-2xl border border-slate-200 bg-slate-50 p-4'>
            <h2 className='text-lg font-semibold'>Payment</h2>
            <p className='mt-2 text-sm text-slate-600'>
              Total: <span className='font-semibold text-slate-900'>{`\u20B9${subtotal.toFixed(2)}`}</span>
            </p>
            <button
              onClick={handlePayment}
              className='mt-4 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800'
            >
              Pay with Razorpay
            </button>
          </aside>
        </div>

      </section>
    </div>
  )
}

export default CheckoutPage
