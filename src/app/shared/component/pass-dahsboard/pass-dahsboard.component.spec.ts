import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassDahsboardComponent } from './pass-dahsboard.component';

describe('PassDahsboardComponent', () => {
  let component: PassDahsboardComponent;
  let fixture: ComponentFixture<PassDahsboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassDahsboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassDahsboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
