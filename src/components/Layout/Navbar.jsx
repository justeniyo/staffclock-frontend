import { Navbar, Container, Button } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function AppNavbar({ onToggleMobile }) {
  const { user, isOnManager } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const showPortal = user?.role === 'staff' && user?.isManager
  const goPortal = () => {
    if (isOnManager) navigate('/staff-dashboard')
    else navigate('/manager-dashboard')
  }

  const portalLabel = isOnManager ? 'Staff Portal' : 'Manager Portal'

  return (
    <Navbar bg="warning" expand="lg" className="app-navbar px-3">
      <Container fluid className="p-0 d-flex align-items-center justify-content-between gap-2">
        <Navbar.Brand href="/" className="brand-big">StaffClock</Navbar.Brand>

        <div className="d-flex align-items-center gap-2 ms-auto">
          {showPortal && (
            <Button className="portal-btn d-none d-lg-inline" onClick={goPortal}>{portalLabel}</Button>
          )}
          <Button
            className="d-lg-none order-2"
            variant="outline-dark"
            onClick={onToggleMobile}
            aria-label="Toggle sidebar"
          >
            ☰
          </Button>
          {showPortal && (
            <Button className="portal-btn d-lg-none order-1" onClick={goPortal}>{portalLabel}</Button>
          )}
        </div>
      </Container>
    </Navbar>
  )
}
