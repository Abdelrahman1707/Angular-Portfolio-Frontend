import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-editabout',
  imports: [FormsModule],
  templateUrl: './editabout.html',
  styleUrl: './editabout.css',
})
export class Editabout implements OnInit {
  aboutMe: string = '';

  constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.portfolioService.getUserData().subscribe(res => {
      const data = Array.isArray(res) && res.length > 0 ? res[0] : res;
      if (data) {
        this.aboutMe = data.aboutMe || '';
        this.cdr.markForCheck();
      }
    });
  }

  saveChanges() {
    if (this.aboutMe) {
      this.portfolioService.updateAboutMe(this.aboutMe).subscribe(() => {
        alert('About section updated successfully!');
      });
    }
  }
}
