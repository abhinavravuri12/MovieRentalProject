import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveRentalsComponent } from './approve-rentals.component';

describe('ApproveRentalsComponent', () => {
  let component: ApproveRentalsComponent;
  let fixture: ComponentFixture<ApproveRentalsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApproveRentalsComponent]
    });
    fixture = TestBed.createComponent(ApproveRentalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
