import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetLoansById } from './get-loans-by-id';

describe('GetLoansById', () => {
  let component: GetLoansById;
  let fixture: ComponentFixture<GetLoansById>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetLoansById],
    }).compileComponents();

    fixture = TestBed.createComponent(GetLoansById);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
