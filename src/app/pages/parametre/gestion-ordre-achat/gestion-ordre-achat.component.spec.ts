import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionOrdreAchatComponent } from './gestion-ordre-achat.component';

describe('GestionOrdreAchatComponent', () => {
  let component: GestionOrdreAchatComponent;
  let fixture: ComponentFixture<GestionOrdreAchatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionOrdreAchatComponent]
    });
    fixture = TestBed.createComponent(GestionOrdreAchatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
