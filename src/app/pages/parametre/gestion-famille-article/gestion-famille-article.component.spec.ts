import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionFamilleArticleComponent } from './gestion-famille-article.component';

describe('GestionFamilleArticleComponent', () => {
  let component: GestionFamilleArticleComponent;
  let fixture: ComponentFixture<GestionFamilleArticleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionFamilleArticleComponent]
    });
    fixture = TestBed.createComponent(GestionFamilleArticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
