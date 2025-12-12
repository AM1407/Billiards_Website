import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Uitslagen } from './uitslagen';

describe('Uitslagen', () => {
  let component: Uitslagen;
  let fixture: ComponentFixture<Uitslagen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Uitslagen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Uitslagen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
