import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {

  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/projects`);
  }

  getSkills(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/skills`);
  }

  getUserData(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/userData`);
  }

  updateContacts(contactData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/userData/contacts`, contactData);
  }

  updateAboutMe(aboutMe: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/userData/aboutMe`, { aboutMe });
  }

  updatePortfolioImage(portfolioImage: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/userData/create`, { portfolioImage });
  }

  updateHeroTitle(heroTitle: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/userData/heroTitle`, { heroTitle });
  }

  updateHeroDescription(heroDescription: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/userData/heroDescription`, { heroDescription });
  }

  updateAllUserData(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/userData/updateAll`, data);
  }

  addProject(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/projects`, data);
  }

  updateProject(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/projects/${id}`, data);
  }

  deleteProject(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/projects/delete/${id}`);
  }

  addSkill(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/skills/create`, data);
  }

  deleteSkill(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/skills/delete/${id}`);
  }

  sendMessage(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/messages`, data);
  }

  getMessages(): Observable<any> {
    return this.http.get(`${this.apiUrl}/messages`);
  }

  deleteMessage(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/messages/delete/${id}`);
  }
}