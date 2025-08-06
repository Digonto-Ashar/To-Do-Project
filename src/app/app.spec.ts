import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { RouterTestingModule } from '@angular/router/testing'; // import this
import { HttpClientTestingModule } from '@angular/common/http/testing'; // if needed

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        App,
        RouterTestingModule.withRoutes([]),  // <-- add withRoutes to provide ActivatedRoute
        HttpClientTestingModule               // <-- if your app or children use HttpClient
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
   expect(compiled.querySelector('h1')?.textContent).toContain('TO-DO APP');

  });
});
