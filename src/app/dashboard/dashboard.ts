import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  isConnected = signal<boolean>(false);

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.checkApiStatus();
  }

  checkApiStatus() {
    this.http.get('http://localhost:3000/ping', { responseType: 'text' }).subscribe({
      next: () => this.isConnected.set(true),
      error: () => this.isConnected.set(false)
    });
  }
}
