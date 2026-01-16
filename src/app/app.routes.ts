import { Routes } from '@angular/router';
import { Homecomponent } from './homecomponent/homecomponent';
import { Aboutcomponent } from './aboutcomponent/aboutcomponent';
import { Contactcomponent } from './contactcomponent/contactcomponent';
import { Logincomponent } from './logincomponent/logincomponent';
import { PageNotFoundComponent } from './page-not-found-component/page-not-found-component';

export const routes: Routes = [
    {path:'',component: Homecomponent},
    {path:'home', component: Homecomponent},
    {path:'about',loadComponent: ()=> import('./aboutcomponent/aboutcomponent').then(c=>c.Aboutcomponent)},
    {path:'contact', component: Contactcomponent},
    {path:'login', component: Logincomponent},
    {path:'**',component:PageNotFoundComponent}
];
