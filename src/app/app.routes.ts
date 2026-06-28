import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/catalog/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login.component/login.component').then(m => m.LoginComponent)
  },
  // {
  //   path: 'register',
  //   loadComponent: () =>
  //     import('./features/auth/register/register').then(m => m.RegisterComponent)
  // },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/catalog/product-list/product-list').then(m => m.ProductList)
  },
  // {
  //   path: 'products/:id',
  //   loadComponent: () =>
  //     import('./features/catalog/product-detail/product-detail').then(m => m.ProductDetailComponent)
  // },
  // {
  //   path: 'cart',
  //   loadComponent: () =>
  //     import('./features/cart/cart').then(m => m.CartComponent)
  // },
  // {
  //   path: 'checkout',
  //   loadComponent: () =>
  //     import('./features/checkout/checkout').then(m => m.CheckoutComponent)
  // },
  // {
  //   path: 'orders',
  //   loadComponent: () =>
  //     import('./features/orders/orders').then(m => m.OrdersComponent)
  // },
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/admin.routes').then(m => m.adminRoutes)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found').then(m => m.NotFoundComponent)
  }
];