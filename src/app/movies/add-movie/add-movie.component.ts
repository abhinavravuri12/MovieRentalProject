import { Component, OnInit } from '@angular/core';

@Component({

  selector: 'app-add-movie',

  templateUrl: './add-movie.component.html'

})

export class AddMovieComponent implements OnInit {

  movie = { title: '', genre: '', language: '', stock: 0, bluRayCost: 0 };

  recentlyAdded: any[] = [];

  constructor() {}

  ngOnInit(): void {

    // Load previously added movies from localStorage

    const savedMovies = localStorage.getItem('recentlyAddedMovies');

    if (savedMovies) {

      this.recentlyAdded = JSON.parse(savedMovies);

    }

  }

  addMovie() {

    // Validation

    if (!this.movie.title || !this.movie.genre || !this.movie.language) {

      alert('Please fill in all required fields');

      return;

    }

    // Create new movie

    const newMovie = { ...this.movie, id: Date.now() };

    // Update recently added list

    this.recentlyAdded.unshift(newMovie);

    // Save recently added movies

    localStorage.setItem('recentlyAddedMovies', JSON.stringify(this.recentlyAdded));

    // Save to all movies list

    const movies = JSON.parse(localStorage.getItem('movies') || '[]');

    movies.push(newMovie);

    localStorage.setItem('movies', JSON.stringify(movies));

    // Also add to rentals (Pending approval)

    const rentals = JSON.parse(localStorage.getItem('rentals') || '[]');

    rentals.push({

      id: Date.now(),

      movieId: newMovie.id,

      movieTitle: newMovie.title,

      customer: 'Demo Customer', // later connect with real customer login

      days: 5,

      status: 'Pending'

    });

    localStorage.setItem('rentals', JSON.stringify(rentals));

    alert('Movie added successfully');

    // Reset form

    this.movie = { title: '', genre: '', language: '', stock: 0, bluRayCost: 0 };

  }

}
 