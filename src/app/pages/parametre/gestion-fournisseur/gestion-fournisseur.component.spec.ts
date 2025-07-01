import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionFournisseurComponent } from './gestion-fournisseur.component';

describe('GestionFournisseurComponent', () => {
  let component: GestionFournisseurComponent;
  let fixture: ComponentFixture<GestionFournisseurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionFournisseurComponent]
    });
    fixture = TestBed.createComponent(GestionFournisseurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
