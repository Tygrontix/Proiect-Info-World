import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Echipamente } from './echipamente';

describe('Echipamente', () => {
  let component: Echipamente;
  let fixture: ComponentFixture<Echipamente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Echipamente],
    }).compileComponents();

    fixture = TestBed.createComponent(Echipamente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
