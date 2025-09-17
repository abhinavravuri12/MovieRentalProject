import { Component, OnInit } from '@angular/core';
import { AdminService } from '../services/admin.service';
@Component({
 selector: 'app-home',
 templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
 movies: any[] = [];
 constructor(private adminService: AdminService) {}
 ngOnInit(): void {
   this.loadMovies();
 }
 loadMovies() {
   this.adminService.getMovies().subscribe({
     next: (data: any) => this.movies = data,
     error: (err: any) => console.error(err)
   });
 }
}