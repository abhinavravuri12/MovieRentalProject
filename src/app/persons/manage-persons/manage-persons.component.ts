import { Component, OnInit } from '@angular/core';

import { AdminService } from '../../services/admin.service';

@Component({

  selector: 'app-manage-persons',

  templateUrl: './manage-persons.component.html'

})

export class ManagePersonsComponent implements OnInit {

  persons: any[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {

    this.loadPersons();

  }

  loadPersons() {

    this.adminService.getPersons().subscribe({

      next: (data: any) => this.persons = data,

      error: (err: any) => console.error('Load persons error', err)

    });

  }

  deletePerson(id: number) {

    if (!confirm('Delete this person?')) return;

    this.adminService.deletePerson(id).subscribe({

      next: () => this.loadPersons(),

      error: (err: any) => console.error('Delete error', err)

    });

  }

}
 