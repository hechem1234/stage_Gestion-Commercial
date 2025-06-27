import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFamilleArticleComponent } from './add-famille-article.component';

describe('AddFamilleArticleComponent', () => {
  let component: AddFamilleArticleComponent;
  let fixture: ComponentFixture<AddFamilleArticleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddFamilleArticleComponent]
    });
    fixture = TestBed.createComponent(AddFamilleArticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
