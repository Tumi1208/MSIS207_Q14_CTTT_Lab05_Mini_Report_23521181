import { useDispatch, useSelector } from 'react-redux'
import { selectIsDarkMode, toggleTheme } from '../store/uiSlice'

const ThemeToggle = () => {
  const dispatch = useDispatch()
  const isDarkMode = useSelector(selectIsDarkMode)

  const icon = isDarkMode ? '☀️' : '🌙'
  const label = isDarkMode ? 'Light Mode' : 'Dark Mode'

  return (
    <button type="button" className="ghost" onClick={() => dispatch(toggleTheme())} aria-label="Toggle theme">
      {icon} {label}
    </button>
  )
}

export default ThemeToggle
