import { describe, it, expect, beforeEach } from 'vitest'
import { useAuthStore } from '../auth-store'

describe('auth-store', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: { name: 'Admin User', role: 'admin' },
    })
  })

  it('defaults to admin role', () => {
    const state = useAuthStore.getState()
    expect(state.user.role).toBe('admin')
  })

  it('admin can create, edit, and delete', () => {
    const state = useAuthStore.getState()
    expect(state.canCreate()).toBe(true)
    expect(state.canEdit()).toBe(true)
    expect(state.canDelete()).toBe(true)
  })

  it('editor can create and edit but not delete', () => {
    useAuthStore.getState().setRole('editor')
    const state = useAuthStore.getState()
    expect(state.canCreate()).toBe(true)
    expect(state.canEdit()).toBe(true)
    expect(state.canDelete()).toBe(false)
  })

  it('viewer cannot create, edit, or delete', () => {
    useAuthStore.getState().setRole('viewer')
    const state = useAuthStore.getState()
    expect(state.canCreate()).toBe(false)
    expect(state.canEdit()).toBe(false)
    expect(state.canDelete()).toBe(false)
  })

  it('setRole updates the user role', () => {
    useAuthStore.getState().setRole('viewer')
    expect(useAuthStore.getState().user.role).toBe('viewer')
    expect(useAuthStore.getState().user.name).toBe('Admin User')
  })
})
