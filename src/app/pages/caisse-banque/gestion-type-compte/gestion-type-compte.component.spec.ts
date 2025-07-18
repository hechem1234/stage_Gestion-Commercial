import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionTypeCompteComponent } from './gestion-type-compte.component';

describe('GestionTypeCompteComponent', () => {
  let component: GestionTypeCompteComponent;
  let fixture: ComponentFixture<GestionTypeCompteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionTypeCompteComponent]
    });
    fixture = TestBed.createComponent(GestionTypeCompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
