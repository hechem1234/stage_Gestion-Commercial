import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionTvaComponent } from './gestion-tva.component';

describe('GestionTvaComponent', () => {
  let component: GestionTvaComponent;
  let fixture: ComponentFixture<GestionTvaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionTvaComponent]
    });
    fixture = TestBed.createComponent(GestionTvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
