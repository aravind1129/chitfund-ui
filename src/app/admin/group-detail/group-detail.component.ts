import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe } from '@angular/common';
import { AdminService, PayMode } from '../../core/admin.service';
import { AdminGroupDetail, MemberRow, PaymentCell } from '../../core/models';

@Component({
  selector: 'app-group-detail',
  imports: [RouterLink, DatePipe, DecimalPipe],
  templateUrl: './group-detail.component.html',
  styleUrl: './group-detail.component.scss',
})
export class GroupDetailComponent {
  private route = inject(ActivatedRoute);
  private admin = inject(AdminService);
  private id = Number(this.route.snapshot.paramMap.get('id'));

  group = signal<AdminGroupDetail | null>(null);
  selected = signal<{ member: MemberRow; cell: PaymentCell } | null>(null);
  mode = signal<PayMode>('CASH');
  reference = signal('');
  paidOn = signal(new Date().toISOString().slice(0, 10));
  error = signal('');
  busy = signal(false);

  constructor() {
    this.load();
  }

  load() {
    this.admin.groupDetail(this.id).subscribe({
      next: g => this.group.set(g),
      error: () => this.error.set('Could not load group'),
    });
  }

  symbol(s: string): string {
    switch (s) {
      case 'PAID': return '✓';
      case 'PENDING_VERIFICATION': return '?';
      case 'REJECTED': return '✗';
      default: return '·';
    }
  }

  paidCount(monthIndex: number): number {
    const g = this.group();
    return g ? g.members.filter(m => m.cells[monthIndex]?.status === 'PAID').length : 0;
  }

  select(member: MemberRow, cell: PaymentCell) {
    this.error.set('');
    this.selected.set({ member, cell });
  }

  setMode(value: string) {
    this.mode.set(value as PayMode);
  }

  markPaid() {
    const sel = this.selected();
    if (!sel || this.busy()) return;
    this.busy.set(true);
    this.admin
      .markPaid(sel.cell.paymentId, {
        mode: this.mode(),
        reference: this.reference() || undefined,
        paidOn: this.paidOn(),
      })
      .subscribe({
        next: () => {
          this.busy.set(false);
          this.selected.set(null);
          this.reference.set('');
          this.load();
        },
        error: () => {
          this.busy.set(false);
          this.error.set('Mark paid failed');
        },
      });
  }
}