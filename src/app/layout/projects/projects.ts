import { Component, OnInit, signal } from '@angular/core';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})

export class Projects implements OnInit {

  projects = signal<any[]>([]);

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.portfolioService.getProjects().subscribe({
      next: (res) => {
        this.projects.set(Array.isArray(res) ? res : []);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}