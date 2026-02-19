import { createContext, useContext, useMemo } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const addToast = (message, type = 'info') => {
    const map = {
      success: toast.success,
      error: toast.error,
      info: toast.info,
    }
    const notify = map[type] ?? toast
    notify(message, {
      position: 'top-right',
      autoClose: 2800,
      hideProgressBar: false,
      pauseOnHover: true,
      draggable: true,
      theme: 'colored',
    })
  }

  const value = useMemo(() => ({ addToast }), [])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
