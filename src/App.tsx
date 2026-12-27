import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Shell from './layout/Shell'
import Boot, { bootSeenToday } from './pages/Boot'
import Unlock from './pages/Unlock'
import { useSession } from './session'
import { Cherry } from './ui/icons'
import Closet from './pages/Closet'
import Wardrobe from './pages/Wardrobe'
import Category from './pages/Category'
import ItemDetail from './pages/ItemDetail'
import AddItem from './pages/AddItem'
import { LookDetail, Looks, SaveLook } from './pages/Looks'
import AutoDress from './pages/AutoDress'
import PickForMe from './pages/PickForMe'
import PhotoSetup from './pages/PhotoSetup'
import { Settings } from './pages/Settings'
import './pages/pages.css'

/* Boot once a day, then the unlock screen, then the closet. */
function Gate({ children }: { children: JSX.Element }) {
  const { pathname } = useLocation()
  const { state, failed } = useSession()
  if (!bootSeenToday()) return <Navigate to="/boot" replace state={{ from: pathname }} />
  if (!state && !failed) {
    return <div className="checking kiss-paper"><Cherry size={40} /></div>
  }
  if (!state?.ok) return <Navigate to="/unlock" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/boot" element={<Boot />} />
      <Route path="/unlock" element={<Unlock />} />
      <Route element={<Gate><Shell /></Gate>}>
        <Route index element={<Closet />} />
        <Route path="wardrobe" element={<Wardrobe />} />
        <Route path="category/:cat" element={<Category />} />
        <Route path="item/:id" element={<ItemDetail />} />
        <Route path="add" element={<AddItem />} />
        <Route path="looks" element={<Looks />} />
        <Route path="looks/save" element={<SaveLook />} />
        <Route path="looks/:id" element={<LookDetail />} />
        <Route path="auto-dress" element={<AutoDress />} />
        <Route path="pick" element={<PickForMe />} />
        <Route path="settings" element={<Settings />} />
        <Route path="settings/photo" element={<PhotoSetup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
