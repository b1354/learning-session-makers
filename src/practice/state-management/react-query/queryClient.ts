import { QueryClient } from '@tanstack/react-query'

/**
 * Satu QueryClient berisi cache server-state. Dibuat lewat factory supaya
 * unit test bisa memakai client baru dan tidak berbagi cache antar test.
 */
export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        gcTime: 5 * 60_000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  })
