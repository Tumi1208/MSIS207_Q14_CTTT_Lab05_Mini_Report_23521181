import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import App from '../src/App'
import authReducer from '../src/store/authSlice'
import inventoryReducer from '../src/store/inventorySlice'
import uiReducer from '../src/store/uiSlice'

const renderWithProviders = () => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      inventory: inventoryReducer,
      ui: uiReducer,
    },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    </Provider>,
  )
}

describe('Login flow integration', () => {
  beforeEach(() => {
    if (!global.fetch) {
      global.fetch = () => Promise.resolve()
    }
    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({}),
    })
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('logs in and navigates to the dashboard', async () => {
    renderWithProviders()
    const user = userEvent.setup()

    await user.type(screen.getByLabelText(/email/i), 'test@example.com')
    await user.type(screen.getByLabelText(/password/i), 'supersecret')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(await screen.findByText(/welcome to nexsales/i)).toBeInTheDocument()
    expect(screen.queryByText(/please log in/i)).not.toBeInTheDocument()
  })
})
