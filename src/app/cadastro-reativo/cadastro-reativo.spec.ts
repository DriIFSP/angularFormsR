import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroReativo } from './cadastro-reativo';

describe('CadastroReativo', () => {
  let component: CadastroReativo;
  let fixture: ComponentFixture<CadastroReativo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroReativo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroReativo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
