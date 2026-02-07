import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardNotify } from './card-notify';

describe('CardNotify', () => {
  let component: CardNotify;
  let fixture: ComponentFixture<CardNotify>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardNotify]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardNotify);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
