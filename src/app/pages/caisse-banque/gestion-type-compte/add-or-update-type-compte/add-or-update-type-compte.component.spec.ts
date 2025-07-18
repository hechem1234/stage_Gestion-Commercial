import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrUpdateTypeCompteComponent } from './add-or-update-type-compte.component';

describe('AddOrUpdateTypeCompteComponent', () => {
  let component: AddOrUpdateTypeCompteComponent;
  let fixture: ComponentFixture<AddOrUpdateTypeCompteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddOrUpdateTypeCompteComponent]
    });
    fixture = TestBed.createComponent(AddOrUpdateTypeCompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
