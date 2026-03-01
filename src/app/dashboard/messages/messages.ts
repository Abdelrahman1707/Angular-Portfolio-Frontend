import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PortfolioService } from '../../services/portfolio';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-messages',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './messages.html',
    styleUrl: './messages.css',
})
export class MessagesComponent implements OnInit {
    messages: any[] = [];
    selectedMessage: any = null;

    constructor(private portfolioService: PortfolioService, private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.loadMessages();
    }

    loadMessages() {
        this.portfolioService.getMessages().subscribe(res => {
            this.messages = Array.isArray(res) ? res : [];
            this.cdr.markForCheck();
        });
    }

    selectMessage(message: any) {
        this.selectedMessage = message;
    }

    deleteMessage(id: string, event: Event) {
        event.stopPropagation();
        if (confirm('Are you sure you want to delete this message?')) {
            this.portfolioService.deleteMessage(id).subscribe(() => {
                if (this.selectedMessage?._id === id) {
                    this.selectedMessage = null;
                }
                this.loadMessages();
            });
        }
    }
}
