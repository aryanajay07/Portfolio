import { useEffect, useRef } from 'react'
import Typed from 'typed.js'

const useTyped = (strings, options = {}) => {
  const elRef = useRef(null)

  useEffect(() => {
    const typed = new Typed(elRef.current, {
      strings,
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1600,
      loop: true,
      ...options,
    })

    return () => typed.destroy()
  }, [strings, options])

  return elRef
}

export default useTyped
