import { TestBed } from '@angular/core/testing';

import { EchipamenteService } from './echipamente.service';

describe('EchipamenteService', () => {
  let service: EchipamenteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EchipamenteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
