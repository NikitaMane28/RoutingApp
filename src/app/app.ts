import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Aboutcomponent } from './aboutcomponent/aboutcomponent';
import { Contactcomponent } from './contactcomponent/contactcomponent';
import { Homecomponent } from './homecomponent/homecomponent';
import { Logincomponent } from './logincomponent/logincomponent';
import { PageNotFoundComponent } from './page-not-found-component/page-not-found-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Aboutcomponent,Contactcomponent,Homecomponent,Logincomponent,RouterLink,PageNotFoundComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('RoutingApp');
}
