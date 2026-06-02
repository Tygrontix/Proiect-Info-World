import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Angajati } from './angajati';

describe('Angajati', () => {
  let component: Angajati;
  let fixture: ComponentFixture<Angajati>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Angajati],
    }).compileComponents();

    fixture = TestBed.createComponent(Angajati);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
