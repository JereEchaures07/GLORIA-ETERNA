import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NosotrosfundacionComponent } from './nosotrosfundacion.component';

describe('NosotrosfundacionComponent', () => {
  let component: NosotrosfundacionComponent;
  let fixture: ComponentFixture<NosotrosfundacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NosotrosfundacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NosotrosfundacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
