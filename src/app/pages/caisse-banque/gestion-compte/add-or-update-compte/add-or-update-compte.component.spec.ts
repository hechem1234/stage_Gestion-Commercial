import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrUpdateCompteComponent } from './add-or-update-compte.component';

describe('AddOrUpdateCompteComponent', () => {
  let component: AddOrUpdateCompteComponent;
  let fixture: ComponentFixture<AddOrUpdateCompteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddOrUpdateCompteComponent]
    });
    fixture = TestBed.createComponent(AddOrUpdateCompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
