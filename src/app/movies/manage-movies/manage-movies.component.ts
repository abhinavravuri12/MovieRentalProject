import { Component, OnInit } from '@angular/core';

@Component({

  selector: 'app-manage-movies',

  templateUrl: './manage-movies.component.html'

})

export class ManageMoviesComponent implements OnInit {

  movies: any[] = [];

  movie = { title: '', genre: '', language: '', stock: 0, bluRayCost: 0 };

  ngOnInit(): void {

    this.loadMovies();

  }

  loadMovies() {

    const savedMovies = localStorage.getItem('movies');

    if (savedMovies) {

      this.movies = JSON.parse(savedMovies);

    }

  }

  saveMovies() {

    localStorage.setItem('movies', JSON.stringify(this.movies));

  }

  addMovie() {

    if (!this.movie.title || !this.movie.genre || !this.movie.language) {

      alert('Please fill in all required fields');

      return;

    }

    const newMovie = { ...this.movie, id: Date.now() };

    this.movies.unshift(newMovie); // Add to top of list

    this.saveMovies(); // Save to localStorage

    alert('Movie added successfully');

    this.movie = { title: '', genre: '', language: '', stock: 0, bluRayCost: 0 };

  }

  deleteMovie(id: number) {

    if (!confirm('Delete this movie?')) return;

    this.movies = this.movies.filter(m => m.id !== id);

    this.saveMovies(); // Update localStorage

  }

}
 