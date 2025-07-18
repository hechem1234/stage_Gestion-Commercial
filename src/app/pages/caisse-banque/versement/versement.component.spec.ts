import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VersementComponent } from './versement.component';

describe('VersementComponent', () => {
  let component: VersementComponent;
  let fixture: ComponentFixture<VersementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VersementComponent]
    });
    fixture = TestBed.createComponent(VersementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
