import { useEffect, useState } from 'react'

/**
 * Menunda perubahan nilai supaya request tidak dikirim tiap ketikan.
 * Dipakai sama oleh contoh React Query dan SWR.
 */
export const useDebouncedValue = <T>(value: T, delayMs = 400): T => {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(timeout)
  }, [value, delayMs])

  return debounced
}
