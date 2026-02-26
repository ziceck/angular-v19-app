import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalExample2Component } from './signal-example-2.component';

describe('SignalExample2Component', () => {
  let component: SignalExample2Component;
  let fixture: ComponentFixture<SignalExample2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalExample2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalExample2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
