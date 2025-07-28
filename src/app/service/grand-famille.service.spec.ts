import { TestBed } from '@angular/core/testing';

import { GrandFamilleService } from './grand-famille.service';

describe('GrandFamilleService', () => {
  let service: GrandFamilleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GrandFamilleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
