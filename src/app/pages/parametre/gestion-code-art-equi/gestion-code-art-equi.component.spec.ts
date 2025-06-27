import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionCodeArtEquiComponent } from './gestion-code-art-equi.component';

describe('GestionCodeArtEquiComponent', () => {
  let component: GestionCodeArtEquiComponent;
  let fixture: ComponentFixture<GestionCodeArtEquiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionCodeArtEquiComponent]
    });
    fixture = TestBed.createComponent(GestionCodeArtEquiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
