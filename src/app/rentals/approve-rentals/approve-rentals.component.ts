import { Component, OnInit } from '@angular/core';

@Component({

  selector: 'app-approve-rentals',

  templateUrl: './approve-rentals.component.html'

})

export class ApproveRentalsComponent implements OnInit {

  rentals: any[] = [];

  approvedRentals: any[] = [];

  rejectedRentals: any[] = [];

  ngOnInit(): void {

    this.loadData();

  }

  // Load from localStorage

  loadData() {

    this.rentals = JSON.parse(localStorage.getItem('rentals') || '[]');

    this.approvedRentals = JSON.parse(localStorage.getItem('approvedRentals') || '[]');

    this.rejectedRentals = JSON.parse(localStorage.getItem('rejectedRentals') || '[]');

    // If nothing yet, seed some sample rentals

    if (this.rentals.length === 0 && this.approvedRentals.length === 0 && this.rejectedRentals.length === 0) {

      this.rentals = [

        { id: 1, movieTitle: 'Inception', customer: 'John Doe', days: 5 },

        { id: 2, movieTitle: 'Avatar', customer: 'Jane Smith', days: 3 },

        { id: 3, movieTitle: 'Interstellar', customer: 'Michael Brown', days: 7 }

      ];

      this.saveData();

    }

  }

  // Save to localStorage

  saveData() {

    localStorage.setItem('rentals', JSON.stringify(this.rentals));

    localStorage.setItem('approvedRentals', JSON.stringify(this.approvedRentals));

    localStorage.setItem('rejectedRentals', JSON.stringify(this.rejectedRentals));

  }

  approveRental(id: number) {

    const rental = this.rentals.find(r => r.id === id);

    if (rental) {

      this.approvedRentals.push(rental);

      this.rentals = this.rentals.filter(r => r.id !== id);

      this.saveData();

      alert(`Rental for "${rental.movieTitle}" approved!`);

    }

  }

  rejectRental(id: number) {

    const rental = this.rentals.find(r => r.id === id);

    if (rental) {

      this.rejectedRentals.push(rental);

      this.rentals = this.rentals.filter(r => r.id !== id);

      this.saveData();

      alert(`Rental for "${rental.movieTitle}" rejected!`);

    }

  }

  deleteRentalFromApproved(id: number) {

    this.approvedRentals = this.approvedRentals.filter(r => r.id !== id);

    this.saveData();

  }

  deleteRentalFromRejected(id: number) {

    this.rejectedRentals = this.rejectedRentals.filter(r => r.id !== id);

    this.saveData();

  }

}
 