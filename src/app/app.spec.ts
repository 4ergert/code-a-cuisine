import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the home page at the root route', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('home works!');
  });

  it('should navigate to the recipe generator when Get started is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('app-button button') as HTMLButtonElement;
    expect(button.textContent).toContain('Get started');
    button.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/gen-recipe');
    expect(fixture.nativeElement.textContent).toContain('gen-recipe works!');
  });
});
