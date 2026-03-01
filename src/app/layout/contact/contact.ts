import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  email = signal<string>('abdelrahmanatef59@gmail.com');
  phone = signal<string>('+20 109 274 1312');
  linkedIn = signal<string>('');
  github = signal<string>('');

  nameForm: string = '';
  emailForm: string = '';
  messageForm: string = '';

  constructor(private portfolioService: PortfolioService) { }

  ngOnInit(): void {
    this.portfolioService.getUserData().subscribe(res => {
      const data = Array.isArray(res) && res.length > 0 ? res[0] : res;
      if (data) {
        this.email.set(data.email || this.email());
        this.phone.set(data.phone || this.phone());
        this.linkedIn.set(data.linkedIn || this.linkedIn());
        this.github.set(data.github || this.github());
      }
    });
  }

  onSubmit() {
    const messageData = {
      name: this.nameForm,
      email: this.emailForm,
      message: this.messageForm
    };

    this.portfolioService.sendMessage(messageData).subscribe(() => {
      alert('Message sent successfully!');
      this.nameForm = '';
      this.emailForm = '';
      this.messageForm = '';
    });
  }
}
