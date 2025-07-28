import { TestBed } from '@angular/core/testing';

import { FamilleArticleService } from './famille-article.service';

describe('FamilleArticleService', () => {
  let service: FamilleArticleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FamilleArticleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
