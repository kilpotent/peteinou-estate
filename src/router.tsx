import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import Anathesi from './pages/Anathesi'
import Company from './pages/Company'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Listings from './pages/Listings'
import Loan from './pages/Loan'
import News from './pages/News'
import NotFound from './pages/NotFound'
import Property from './pages/Property'
import Zitisi from './pages/Zitisi'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound eyebrow="ΣΦΑΛΜΑ" title="Κάτι πήγε στραβά" text="Παρουσιάστηκε ένα πρόβλημα. Δοκιμάστε να ανανεώσετε τη σελίδα." />,
    children: [
      { index: true, element: <Home /> },
      { path: 'akinita', element: <Listings /> },
      { path: 'akinita/:cat', element: <Listings /> },
      { path: 'poliseis', element: <Listings deal="sale" /> },
      { path: 'poliseis/:cat', element: <Listings deal="sale" /> },
      { path: 'enoikiaseis', element: <Listings deal="rent" /> },
      { path: 'enoikiaseis/:cat', element: <Listings deal="rent" /> },
      { path: 'akinito/:id', element: <Property /> },
      { path: 'anathesi', element: <Anathesi /> },
      { path: 'zitisi', element: <Zitisi /> },
      { path: 'etaireia', element: <Company /> },
      { path: 'stegastiko-daneio', element: <Loan /> },
      { path: 'epikoinonia', element: <Contact /> },
      { path: 'anakoinoseis', element: <News /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
