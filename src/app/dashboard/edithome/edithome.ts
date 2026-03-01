import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-edithome',
  imports: [FormsModule],
  templateUrl: './edithome.html',
  styleUrl: './edithome.css',
})
export class Edithome implements OnInit {
  heroTitle: string = '';
  heroDescription: string = '';
  portfolioImage: string = '';

  constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.portfolioService.getUserData().subscribe(res => {
      const data = Array.isArray(res) && res.length > 0 ? res[0] : res;
      if (data) {
        this.heroTitle = data.heroTitle || '';
        this.heroDescription = data.heroDescription || '';
        this.portfolioImage = data.portfolioImage || '';
        this.cdr.markForCheck();
      }
    });
  }

  saveChanges() {
    const data = {
      heroTitle: this.heroTitle,
      heroDescription: this.heroDescription,
      portfolioImage: this.portfolioImage
    };
    this.portfolioService.updateAllUserData(data).subscribe({
      next: () => {
        alert('Home section updated successfully!');
      },
      error: (err) => {
        console.error(err);
        alert('Failed to update home section.');
      }
    });
  }
}
