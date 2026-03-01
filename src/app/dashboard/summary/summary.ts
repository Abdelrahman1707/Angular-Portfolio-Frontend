import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-summary',
  imports: [],
  templateUrl: './summary.html',
  styleUrl: './summary.css',
})
export class Summary implements OnInit {
  projectsCount: number = 0;
  skillsCount: number = 0;
  messagesCount: number = 0;

  constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.portfolioService.getProjects().subscribe(res => {
      this.projectsCount = Array.isArray(res) ? res.length : 0;
      this.cdr.markForCheck();
    });
    this.portfolioService.getSkills().subscribe(res => {
      this.skillsCount = Array.isArray(res) ? res.length : 0;
      this.cdr.markForCheck();
    });
    this.portfolioService.getMessages().subscribe(res => {
      this.messagesCount = Array.isArray(res) ? res.length : 0;
      this.cdr.markForCheck();
    });
  }
}
