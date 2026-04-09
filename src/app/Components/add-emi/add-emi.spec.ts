import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEmi } from './add-emi';

describe('AddEmi', () => {
  let component: AddEmi;
  let fixture: ComponentFixture<AddEmi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEmi],
    }).compileComponents();

    fixture = TestBed.createComponent(AddEmi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
