import { NgModule } from '@angular/core';

import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';

import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';

import { HomeComponent } from './home/home.component';

import { AddMovieComponent } from './movies/add-movie/add-movie.component';

import { ManageMoviesComponent } from './movies/manage-movies/manage-movies.component';

import { AddPersonComponent } from './persons/add-person/add-person.component';

import { ManagePersonsComponent } from './persons/manage-persons/manage-persons.component';

import { ApproveRentalsComponent } from './rentals/approve-rentals/approve-rentals.component';

@NgModule({

  declarations: [

    AppComponent,

    HomeComponent,

    AddMovieComponent,

    ManageMoviesComponent,

    AddPersonComponent,

    ManagePersonsComponent,

    ApproveRentalsComponent

  ],

  imports: [

    BrowserModule,

    FormsModule,

    HttpClientModule,

    AppRoutingModule

  ],

  providers: [],

  bootstrap: [AppComponent]

})

export class AppModule {}
 