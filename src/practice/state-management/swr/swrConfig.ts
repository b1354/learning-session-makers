import type { SWRConfiguration } from 'swr'

/**
 * Konfigurasi global SWR untuk halaman contoh.
 * - `revalidateOnFocus: false` supaya tab switch tidak memicu request.
 * - `keepPreviousData: true` menahan data lama saat key berubah (pagination).
 * - `errorRetryCount: 1` membatasi retry agar tidak menunggu lama.
 */
export const swrConfig: SWRConfiguration = {
  revalidateOnFocus: false,
  keepPreviousData: true,
  errorRetryCount: 1,
  dedupingInterval: 5_000,
}
