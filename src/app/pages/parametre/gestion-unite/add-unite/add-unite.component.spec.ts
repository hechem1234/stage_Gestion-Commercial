import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddUniteComponent } from './add-unite.component';

describe('AddUniteComponent', () => {
  let component: AddUniteComponent;
  let fixture: ComponentFixture<AddUniteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddUniteComponent]
    });
    fixture = TestBed.createComponent(AddUniteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
