import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetEmiById } from './get-emi-by-id';

describe('GetEmiById', () => {
  let component: GetEmiById;
  let fixture: ComponentFixture<GetEmiById>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetEmiById],
    }).compileComponents();

    fixture = TestBed.createComponent(GetEmiById);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
