import { useLocation, useNavigate } from 'react-router-dom'
import { useT } from '../lib/i18n'
import { globalDestinationForPath } from '../lib/moneyContext'
import CenterActionButton from './navigation/CenterActionButton'
import NavItem from './navigation/NavItem'
import { NavIcon } from './navigation/NavIcon'
import PaperSurface from './navigation/PaperSurface'
import { primaryNavItems } from './navigation/navConfig'

export default function BottomNavigation({
  onQuickAdd = () => undefined,
  quickAddOpen = false,
  quickAddAvailable = true,
}: {
  onQuickAdd?: () => void
  quickAddOpen?: boolean
  quickAddAvailable?: boolean
}) {
  const t = useT()
  const navigate = useNavigate()
  const location = useLocation()
  const active = globalDestinationForPath(location.pathname)
  const [daily, insights, shared, me] = primaryNavItems

  const item = (entry: (typeof primaryNavItems)[number]) => (
    <NavItem
      key={entry.id}
      label={t(entry.label)}
      active={active === entry.id}
      icon={<NavIcon id={entry.id} />}
      onClick={() => navigate(entry.path)}
    />
  )

  return (
    <>
      <div className="tt-nav-blur" aria-hidden="true" data-testid="tt-nav-blur" />
      <nav className="tt-nav" aria-label={t('navigation.primary')}>
        <PaperSurface className="tt-nav-surface">
          <div className="tt-nav-grid">
            {item(daily)}
            {item(shared)}
            <CenterActionButton
              label={t('ledger.quickAddLabel')}
              onClick={onQuickAdd}
              open={quickAddOpen}
              disabled={!quickAddAvailable}
              resetKey={location.key}
            />
            {item(insights)}
            {item(me)}
          </div>
        </PaperSurface>
      </nav>
    </>
  )
}
