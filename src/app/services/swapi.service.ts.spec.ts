import { TestBed } from '@angular/core/testing';

import { SwapiServiceTs } from './swapi.service.ts';

describe('SwapiServiceTs', () => {
  let service: SwapiServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SwapiServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
