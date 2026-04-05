import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { AccountPage } from './pages/AccountPage';
import { WasteSubmissionPage } from './pages/WasteSubmissionPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'boutique', Component: ShopPage },
      { path: 'produit/:id', Component: ProductPage },
      { path: 'panier', Component: CartPage },
      { path: 'commande', Component: CheckoutPage },
      { path: 'connexion', Component: LoginPage },
      { path: 'compte', Component: AccountPage },
      { path: 'soumettre', Component: WasteSubmissionPage },
      { path: 'a-propos', Component: AboutPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
