import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { PeopleDetailComponent } from './components/people-detail/people-detail';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'people/:id',
    component: PeopleDetailComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];