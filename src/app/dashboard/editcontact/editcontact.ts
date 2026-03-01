import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-editcontact',
  imports: [FormsModule],
  templateUrl: './editcontact.html',
  styleUrl: './editcontact.css',
})
export class Editcontact implements OnInit {
  email: string = '';
  phone: string = '';
  linkedIn: string = '';
  github: string = '';

  constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.portfolioService.getUserData().subscribe(res => {
      const data = Array.isArray(res) && res.length > 0 ? res[0] : res;
      if (data) {
        this.email = data.email || '';
        this.phone = data.phone || '';
        this.linkedIn = data.linkedIn || '';
        this.github = data.github || '';
        this.cdr.markForCheck();
      }
    });
  }

  saveChanges() {
    const contactData = {
      email: this.email,
      phone: this.phone,
      linkedIn: this.linkedIn,
      github: this.github
    };
    this.portfolioService.updateContacts(contactData).subscribe(() => {
      alert('Contact info updated successfully!');
    });
  }
}
