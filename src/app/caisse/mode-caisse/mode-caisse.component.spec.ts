import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeCaisseComponent } from './mode-caisse.component';

describe('ModeCaisseComponent', () => {
  let component: ModeCaisseComponent;
  let fixture: ComponentFixture<ModeCaisseComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModeCaisseComponent]
    });
    fixture = TestBed.createComponent(ModeCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
