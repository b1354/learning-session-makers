import { SWRConfig } from 'swr'
import type { ReactNode } from 'react'

import { swrConfig } from './swrConfig'

/**
 * Provider SWR untuk halaman contoh. Cache default dibuat per-provider oleh
 * SWR, jadi tidak perlu membuat cache manual.
 */
export const SwrProvider = ({ children }: { children: ReactNode }) => (
  <SWRConfig value={swrConfig}>{children}</SWRConfig>
)
