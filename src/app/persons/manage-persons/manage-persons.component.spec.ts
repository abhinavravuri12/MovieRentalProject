import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagePersonsComponent } from './manage-persons.component';

describe('ManagePersonsComponent', () => {
  let component: ManagePersonsComponent;
  let fixture: ComponentFixture<ManagePersonsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ManagePersonsComponent]
    });
    fixture = TestBed.createComponent(ManagePersonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
