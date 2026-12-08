import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { warmCachesAfterLogin } from '../../../FrontEnd/src/services/auth/postLogin'
import { useTransactionsStore } from '../../../FrontEnd/src/stores/transactions'
import { useSettingsStore } from '../../../FrontEnd/src/stores/settings'
import * as transactionDescriptionsService from '../../../FrontEnd/src/services/transactionDescriptionsService'

const STORAGE_KEY = 'pim.transactions'

describe('warmCachesAfterLogin', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    vi.spyOn(transactionDescriptionsService, 'refreshTransactionDescriptions').mockResolvedValue([])
    vi.spyOn(useSettingsStore(), 'refresh').mockResolvedValue()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('clears the cached transactions left by a previous session', () => {
    const cached = {
      transactions: [{ account: 'Everyday', date: '2026-12-03', description: 'Coffee', category: '', amount: -5 }],
      loadedAt: Date.now(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cached))
    const store = useTransactionsStore()
    expect(store.transactions).toHaveLength(1)

    warmCachesAfterLogin()

    expect(store.transactions).toEqual([])
    expect(store.loadedAt).toBeNull()
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})
