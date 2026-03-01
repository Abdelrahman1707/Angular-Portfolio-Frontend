import { Component, OnInit, signal } from '@angular/core';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  skills = signal<any[]>([]);

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit(): void {
    this.portfolioService.getSkills().subscribe({
      next: (res) => {
        this.skills.set(res);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
