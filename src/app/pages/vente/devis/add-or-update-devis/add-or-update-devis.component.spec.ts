import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrUpdateDevisComponent } from './add-or-update-devis.component';

describe('AddOrUpdateDevisComponent', () => {
  let component: AddOrUpdateDevisComponent;
  let fixture: ComponentFixture<AddOrUpdateDevisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddOrUpdateDevisComponent]
    });
    fixture = TestBed.createComponent(AddOrUpdateDevisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
