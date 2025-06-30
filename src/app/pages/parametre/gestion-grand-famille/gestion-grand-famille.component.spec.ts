import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionGrandFamilleComponent } from './gestion-grand-famille.component';

describe('GestionGrandFamilleComponent', () => {
  let component: GestionGrandFamilleComponent;
  let fixture: ComponentFixture<GestionGrandFamilleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionGrandFamilleComponent]
    });
    fixture = TestBed.createComponent(GestionGrandFamilleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
