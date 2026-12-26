import {Routes} from '@angular/router';
import {HomePage,ShopPage,AboutPage,ReviewsPage,ContactPage,AdminPage,WishlistPage,AccountPage} from './pages';

export const routes:Routes=[
  {path:'',component:HomePage,title:'Fannan Corner'},
  {path:'shop',component:ShopPage,title:'Shop | Fannan Corner'},
  {path:'about',component:AboutPage,title:'About | Fannan Corner'},
  {path:'custom',component:ContactPage,title:'Custom Order | Fannan Corner'},
  {path:'reviews',component:ReviewsPage,title:'Reviews | Fannan Corner'},
  {path:'contact',component:ContactPage,title:'Contact | Fannan Corner'},
  {path:'wishlist',component:WishlistPage,title:'Wishlist | Fannan Corner'},
  {path:'account',component:AccountPage,title:'My Account | Fannan Corner'},
  {path:'admin',component:AdminPage,title:'Admin | Fannan Corner'},
  {path:'**',redirectTo:''}
];
