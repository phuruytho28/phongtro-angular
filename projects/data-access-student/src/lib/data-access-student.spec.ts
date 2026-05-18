import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataAccessStudent } from './data-access-student';

describe('DataAccessStudent', () => {
  let component: DataAccessStudent;
  let fixture: ComponentFixture<DataAccessStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataAccessStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataAccessStudent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
