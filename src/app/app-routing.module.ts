import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';

import { AddMovieComponent } from './movies/add-movie/add-movie.component';

import { ManageMoviesComponent } from './movies/manage-movies/manage-movies.component';

import { AddPersonComponent } from './persons/add-person/add-person.component';

import { ManagePersonsComponent } from './persons/manage-persons/manage-persons.component';

import { ApproveRentalsComponent } from './rentals/approve-rentals/approve-rentals.component';

const routes: Routes = [

  { path: '', component: HomeComponent },

  { path: 'movies/add', component: AddMovieComponent },

  { path: 'movies/manage', component: ManageMoviesComponent },

  { path: 'persons/add', component: AddPersonComponent },

  { path: 'persons/manage', component: ManagePersonsComponent },

  { path: 'rentals/approve', component: ApproveRentalsComponent },

  { path: '**', redirectTo: '' }

];

@NgModule({

  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule]

})

export class AppRoutingModule {}
 