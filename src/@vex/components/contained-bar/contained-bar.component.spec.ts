import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainedBarComponent } from './contained-bar.component';

describe('ContainedBarComponent', () => {
  let component: ContainedBarComponent;
  let fixture: ComponentFixture<ContainedBarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ContainedBarComponent]
    });
    fixture = TestBed.createComponent(ContainedBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
