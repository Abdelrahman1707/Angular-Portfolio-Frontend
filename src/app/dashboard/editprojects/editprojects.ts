import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-editprojects',
  imports: [FormsModule],
  templateUrl: './editprojects.html',
  styleUrl: './editprojects.css',
})
export class Editprojects implements OnInit {
  projects: any[] = [];

  title: string = '';
  description: string = '';
  technologies: string = '';
  imageURL: string = '';
  editingProjectId: string | null = null;

  constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.portfolioService.getProjects().subscribe(res => {
      this.projects = Array.isArray(res) ? res : [];
      this.cdr.markForCheck();
    });
  }

  addProject() {
    if (!this.title || !this.description) return;
    const projectData = {
      title: this.title,
      description: this.description,
      technologies: typeof this.technologies === 'string' ? this.technologies.split(',').map(t => t.trim()).filter(t => t) : this.technologies,
      imageURL: this.imageURL
    };

    if (this.editingProjectId) {
      this.portfolioService.updateProject(this.editingProjectId, projectData).subscribe(() => {
        this.resetForm();
        this.loadProjects();
      });
    } else {
      this.portfolioService.addProject(projectData).subscribe(() => {
        this.resetForm();
        this.loadProjects();
      });
    }
  }

  editProject(project: any) {
    this.editingProjectId = project._id;
    this.title = project.title;
    this.description = project.description;
    this.technologies = Array.isArray(project.technologies) ? project.technologies.join(', ') : '';
    this.imageURL = project.imageURL;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetForm() {
    this.editingProjectId = null;
    this.title = '';
    this.description = '';
    this.technologies = '';
    this.imageURL = '';
  }

  deleteProject(id: string) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.portfolioService.deleteProject(id).subscribe(() => {
        this.loadProjects();
      });
    }
  }
}
