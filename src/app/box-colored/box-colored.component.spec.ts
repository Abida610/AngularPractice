import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoxColoredComponent } from './box-colored.component';

describe('BoxColoredComponent', () => {
  let component: BoxColoredComponent;
  let fixture: ComponentFixture<BoxColoredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoxColoredComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BoxColoredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
