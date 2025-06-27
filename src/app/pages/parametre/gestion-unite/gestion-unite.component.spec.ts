import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionUniteComponent } from './gestion-unite.component';

describe('GestionUniteComponent', () => {
  let component: GestionUniteComponent;
  let fixture: ComponentFixture<GestionUniteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionUniteComponent]
    });
    fixture = TestBed.createComponent(GestionUniteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
