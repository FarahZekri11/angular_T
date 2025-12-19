import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCampingComponent } from './list-camping.component';

describe('ListCampingComponent', () => {
  let component: ListCampingComponent;
  let fixture: ComponentFixture<ListCampingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListCampingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCampingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
