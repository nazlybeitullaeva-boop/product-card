import { Component } from '@angular/core';
import { isColor } from '../enums/Color';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.component.css',
  templateUrl: './app.component.html',
})
export class App {
  companyName = 'РУМТИБЕТ';

  constructor() {
    this.countVisit();
    this.saveLastVisit();
  }

  isPrimaryColor(color: number): boolean {
    return isColor(color);
  }

  countVisit() {
    const savedCount = localStorage.getItem('visitCount');
    const nextCount = Number(savedCount ?? '0') + 1;
    localStorage.setItem('visitCount', String(nextCount));
  }

  saveLastVisit() {
    const now = new Date().toISOString();
    localStorage.setItem('lastVisit', now);
  }
}
