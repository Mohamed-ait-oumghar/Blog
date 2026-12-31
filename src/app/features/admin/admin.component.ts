import { Component, inject } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [AsyncPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  
  private apiService = inject(ApiService);

  message$ = this.apiService.getAdmin();
}
