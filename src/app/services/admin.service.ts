import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({

  providedIn: 'root'

})

export class AdminService {

  private baseUrl = 'https://localhost:7210/api/Movies'; // adjust to your backend port

  constructor(private http: HttpClient) {}

  // ---------------------- MOVIES ----------------------

  getMovies(): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/movies`);

  }

  addMovie(movie: any): Observable<any> {

    // Calls backend to persist the movie

    return this.http.post(`${this.baseUrl}/add-movie`, movie);

  }

  updateMovie(id: number, movie: any): Observable<any> {

    return this.http.put(`${this.baseUrl}/update-movie/${id}`, movie);

  }

  deleteMovie(id: number): Observable<any> {

    return this.http.delete(`${this.baseUrl}/delete-movie/${id}`);

  }

  // ---------------------- PERSONS (Customers) ----------------------

  getPersons(): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/persons`);

  }

  addPerson(person: any): Observable<any> {

    return this.http.post(`${this.baseUrl}/add-person`, person);

  }

  updatePerson(id: number, person: any): Observable<any> {

    return this.http.put(`${this.baseUrl}/update-person/${id}`, person);

  }

  deletePerson(id: number): Observable<any> {

    return this.http.delete(`${this.baseUrl}/delete-person/${id}`);

  }

  // ---------------------- RENTALS ----------------------

  getRentals(): Observable<any[]> {

    return this.http.get<any[]>(`${this.baseUrl}/rentals`);

  }

  approveRental(rentalId: number): Observable<any> {

    return this.http.post(`${this.baseUrl}/approve-rental/${rentalId}`, {});

  }

  deleteRental(rentalId: number): Observable<any> {

    return this.http.delete(`${this.baseUrl}/delete-rental/${rentalId}`);

  }

}
 