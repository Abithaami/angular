import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Services } from './components/services/services';
import { Packages } from './components/packages/packages';
import { Gallery } from './components/gallery/gallery';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Home, About, Services, Packages, Gallery, Contact, Footer],
  template: `
    <app-header></app-header>
    <router-outlet></router-outlet>
    <app-home></app-home>
    <app-about></app-about>
    <app-services></app-services>
    <app-packages></app-packages>
    <app-gallery></app-gallery>
    <app-contact></app-contact>
    <app-footer></app-footer>
  `
})
export class App {}
