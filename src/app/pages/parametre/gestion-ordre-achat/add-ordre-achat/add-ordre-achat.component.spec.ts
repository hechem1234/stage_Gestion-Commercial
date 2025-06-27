import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrdreAchatComponent } from './add-ordre-achat.component';

describe('AddOrdreAchatComponent', () => {
  let component: AddOrdreAchatComponent;
  let fixture: ComponentFixture<AddOrdreAchatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddOrdreAchatComponent]
    });
    fixture = TestBed.createComponent(AddOrdreAchatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
