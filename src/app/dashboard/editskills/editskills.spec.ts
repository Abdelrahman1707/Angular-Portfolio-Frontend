import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Editskills } from './editskills';

describe('Editskills', () => {
  let component: Editskills;
  let fixture: ComponentFixture<Editskills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Editskills]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Editskills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
