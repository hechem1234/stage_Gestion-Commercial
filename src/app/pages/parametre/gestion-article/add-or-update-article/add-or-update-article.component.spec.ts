import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrUpdateArticleComponent } from './add-or-update-article.component';

describe('AddOrUpdateArticleComponent', () => {
  let component: AddOrUpdateArticleComponent;
  let fixture: ComponentFixture<AddOrUpdateArticleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddOrUpdateArticleComponent]
    });
    fixture = TestBed.createComponent(AddOrUpdateArticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
