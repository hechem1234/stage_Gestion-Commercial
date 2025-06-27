import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCodeArtEquiComponent } from './add-code-art-equi.component';

describe('AddCodeArtEquiComponent', () => {
  let component: AddCodeArtEquiComponent;
  let fixture: ComponentFixture<AddCodeArtEquiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddCodeArtEquiComponent]
    });
    fixture = TestBed.createComponent(AddCodeArtEquiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
