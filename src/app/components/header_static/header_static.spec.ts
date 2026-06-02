import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderStatic } from './header_static';

describe('HeaderStatic', () => {
  let component: HeaderStatic;
  let fixture: ComponentFixture<HeaderStatic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderStatic],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderStatic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
