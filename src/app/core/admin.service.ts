import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminGroupDetail, AdminSummary, GroupRow } from './models';

export type PayMode = 'CASH' | 'UPI' | 'BANK_TRANSFER';

export interface MarkPaidBody {
  mode: PayMode;
  reference?: string;
  paidOn?: string; // yyyy-MM-dd
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/api/admin`;

  summary(): Observable<AdminSummary> {
    return this.http.get<AdminSummary>(`${this.api}/summary`);
  }

  groups(status?: string): Observable<GroupRow[]> {
    const url = status ? `${this.api}/groups?status=${status}` : `${this.api}/groups`;
    return this.http.get<GroupRow[]>(url);
  }

  groupDetail(id: number): Observable<AdminGroupDetail> {
    return this.http.get<AdminGroupDetail>(`${this.api}/groups/${id}`);
  }

  markPaid(paymentId: number, body: MarkPaidBody): Observable<unknown> {
    return this.http.post(`${this.api}/payments/${paymentId}/mark-paid`, body);
  }
}