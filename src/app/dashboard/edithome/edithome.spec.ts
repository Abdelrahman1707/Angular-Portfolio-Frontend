import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Edithome } from './edithome';

describe('Edithome', () => {
  let component: Edithome;
  let fixture: ComponentFixture<Edithome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Edithome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Edithome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
