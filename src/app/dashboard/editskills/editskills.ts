import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-editskills',
  imports: [FormsModule],
  templateUrl: './editskills.html',
  styleUrl: './editskills.css',
})
export class Editskills implements OnInit {
  skills: any[] = [];
  newSkillName: string = '';

  constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadSkills();
  }

  loadSkills() {
    this.portfolioService.getSkills().subscribe(res => {
      this.skills = Array.isArray(res) ? res : [];
      this.cdr.markForCheck();
    });
  }

  addSkill() {
    if (!this.newSkillName.trim()) return;
    this.portfolioService.addSkill({ name: this.newSkillName }).subscribe(() => {
      this.newSkillName = '';
      this.loadSkills();
    });
  }

  removeSkill(id: string) {
    this.portfolioService.deleteSkill(id).subscribe(() => {
      this.loadSkills();
    });
  }
}
