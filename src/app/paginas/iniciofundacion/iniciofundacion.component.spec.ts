import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IniciofundacionComponent } from './iniciofundacion.component';

describe('IniciofundacionComponent', () => {
  let component: IniciofundacionComponent;
  let fixture: ComponentFixture<IniciofundacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IniciofundacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IniciofundacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
