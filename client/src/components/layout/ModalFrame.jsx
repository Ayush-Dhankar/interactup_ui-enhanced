import { useEffect, useLayoutEffect, useRef } from 'react'

// Keep the background inert until AnimatePresence finishes the exit.
export function ModalFrame({ onClose, children, ...props }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    dialog.querySelector('button').focus({ preventScroll: true })
    return () => dialog.close()
  }, [])

  useEffect(() => {
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  function wrapTab(event) {
    if (event.key !== 'Tab') return
    const controls = event.currentTarget.querySelectorAll('button:enabled, input:enabled, a[href]')
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const target = event.shiftKey ? last : first
      target.focus()
    }
  }

  return (
    <dialog
      {...props}
      ref={ref}
      className="fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-transparent p-4 text-inherit backdrop:bg-transparent"
      onKeyDown={wrapTab}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      {children}
    </dialog>
  )
}
