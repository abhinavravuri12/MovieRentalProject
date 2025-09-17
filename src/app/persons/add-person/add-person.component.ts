import { Component, OnInit } from '@angular/core';

@Component({

  selector: 'app-add-person',

  templateUrl: './add-person.component.html'

})

export class AddPersonComponent implements OnInit {

  persons: any[] = [];

  person = { id: 0, username: '', email: '', role: 'Customer', membershipType: 'Silver' };

  ngOnInit(): void {

    this.loadPersons();

  }

  // Load persons from localStorage

  loadPersons() {

    const saved = localStorage.getItem('persons');

    this.persons = saved ? JSON.parse(saved) : [];

  }

  // Save persons to localStorage

  savePersons() {

    localStorage.setItem('persons', JSON.stringify(this.persons));

  }

  addPerson() {

    if (!this.person.username || !this.person.email) {

      alert('Username and Email are required');

      return;

    }
this.person.id = new Date().getTime(); // unique ID

    this.persons.push({ ...this.person });

    this.savePersons(); // persist in localStorage

    alert('Person added successfully');

    // reset form

    this.person = { id: 0, username: '', email: '', role: 'Customer', membershipType: 'Silver' };

  }

  deletePerson(id: number) {

    this.persons = this.persons.filter(p => p.id !== id);

    this.savePersons(); // update storage

    alert('Person deleted successfully');

  }

}
 