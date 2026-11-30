import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'

// Hook buatan sendiri biar di component kita gak perlu nulis tipe terus.
// Jadi tinggal pakai useAppDispatch() dan useAppSelector().
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
