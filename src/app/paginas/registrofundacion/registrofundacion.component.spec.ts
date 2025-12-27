import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrofundacionComponent } from './registrofundacion.component';

describe('RegistrofundacionComponent', () => {
  let component: RegistrofundacionComponent;
  let fixture: ComponentFixture<RegistrofundacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrofundacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrofundacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
