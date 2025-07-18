import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionRetraitComponent } from './gestion-retrait.component';

describe('GestionRetraitComponent', () => {
  let component: GestionRetraitComponent;
  let fixture: ComponentFixture<GestionRetraitComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionRetraitComponent]
    });
    fixture = TestBed.createComponent(GestionRetraitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
