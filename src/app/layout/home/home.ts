import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { About } from '../about/about';
import { Skills } from '../skills/skills';
import { Projects } from '../projects/projects';
import { Contact } from '../contact/contact';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-home',
  imports: [RouterLink, About, Skills, Projects, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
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
