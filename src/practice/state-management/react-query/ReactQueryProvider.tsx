import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import { createQueryClient } from './queryClient'

const queryClient = createQueryClient()

/**
 * Provider React Query untuk halaman contoh. Client dibuat sekali di module
 * scope supaya cache bertahan selama aplikasi hidup, bukan tiap render.
 */
export const ReactQueryProvider = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
)
