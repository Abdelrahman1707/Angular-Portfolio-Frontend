import { Component, OnInit, signal } from '@angular/core';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  userData = signal<any>(null);

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit(): void {
    this.portfolioService.getUserData().subscribe({
      next: (res) => {
        const data = Array.isArray(res) && res.length > 0 ? res[0] : res;
        this.userData.set(data);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}

// @Component({
//   selector: 'app-about',
//   standalone: true, // If using Angular 17+
//   imports: [], // Add CommonModule if using *ngIf or *ngFor
//   templateUrl: './about.component.html',
//   styleUrls: ['./about.component.css']
// })
