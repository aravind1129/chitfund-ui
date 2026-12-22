import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../core/admin.service';
import { AdminSummary, GroupRow } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private admin = inject(AdminService);

  summary = signal<AdminSummary | null>(null);
  groups = signal<GroupRow[]>([]);
  error = signal('');

  constructor() {
    this.admin.summary().subscribe({
      next: s => this.summary.set(s),
      error: () => this.error.set('Could not load summary'),
    });
    this.admin.groups().subscribe({
      next: g => this.groups.set(g),
      error: () => this.error.set('Could not load groups'),
    });
  }

  percent(g: GroupRow): number {
    return g.totalPayments ? Math.round((g.paidPayments * 100) / g.totalPayments) : 0;
  }
}