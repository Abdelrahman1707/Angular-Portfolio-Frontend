import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editabout } from './editabout';

describe('Editabout', () => {
  let component: Editabout;
  let fixture: ComponentFixture<Editabout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editabout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Editabout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
