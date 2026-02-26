import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StandloneComponentComponent } from './standlone-component.component';

describe('StandloneComponentComponent', () => {
  let component: StandloneComponentComponent;
  let fixture: ComponentFixture<StandloneComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StandloneComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StandloneComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
