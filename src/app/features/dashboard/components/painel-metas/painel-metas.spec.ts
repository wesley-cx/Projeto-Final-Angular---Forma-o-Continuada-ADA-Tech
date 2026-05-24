import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PainelMetas } from './painel-metas';

describe('PainelMetas', () => {
  let component: PainelMetas;
  let fixture: ComponentFixture<PainelMetas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PainelMetas],
    }).compileComponents();

    fixture = TestBed.createComponent(PainelMetas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
