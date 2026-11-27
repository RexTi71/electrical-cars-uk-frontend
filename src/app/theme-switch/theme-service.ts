import {effect, Service, signal} from '@angular/core';

@Service()
export class ThemeService {
  dark = signal<boolean>(
    localStorage.getItem('theme') === 'dark'
    || (!localStorage.getItem('theme')
    && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  constructor() {
    effect(() => {
      const isDark = this.dark();
      document.documentElement.classList.toggle('dark', isDark);
      localStorage.setItem('theme', isDark ? 'dark': 'light');
    })
  }

  toggle(): void{
    this.dark.update(v => !v);
  }
}
