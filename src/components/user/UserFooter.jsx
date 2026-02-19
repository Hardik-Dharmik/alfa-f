function UserFooter() {
  return (
    <footer className='mt-10 border-t border-slate-200 bg-white'>
      <div className='mx-auto max-w-7xl px-4 py-8 sm:px-6'>
        <div className='grid grid-cols-1 gap-6 text-sm sm:grid-cols-2 lg:grid-cols-5'>
          <section>
            <h3 className='text-base font-semibold text-slate-900'>About Company</h3>
            <p className='mt-2 text-slate-500'>
              Alfa Uniforms designs durable and comfortable medical uniforms for
              healthcare professionals.
            </p>
          </section>

          <section>
            <h3 className='text-base font-semibold text-slate-900'>Quick Links</h3>
            <ul className='mt-2 space-y-1 text-slate-500'>
              <li>
                <a href='/' className='hover:text-slate-900'>
                  Shop
                </a>
              </li>
              <li>
                <a href='/shop/category/Surgical' className='hover:text-slate-900'>
                  Categories
                </a>
              </li>
              <li>
                <a href='/shop/color/blue' className='hover:text-slate-900'>
                  Colors
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h3 className='text-base font-semibold text-slate-900'>
              Terms & Conditions
            </h3>
            <p className='mt-2 text-slate-500'>
              Orders, returns, and delivery are governed by standard store terms.
            </p>
          </section>

          <section>
            <h3 className='text-base font-semibold text-slate-900'>Privacy Policy</h3>
            <p className='mt-2 text-slate-500'>
              Your personal and order details are handled with strict data
              protection practices.
            </p>
          </section>

          <section>
            <h3 className='text-base font-semibold text-slate-900'>Contact Info</h3>
            <ul className='mt-2 space-y-1 text-slate-500'>
              <li>Email: support@alfauniforms.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>Address: New Delhi, India</li>
            </ul>
          </section>
        </div>

      </div>
    </footer>
  )
}

export default UserFooter
