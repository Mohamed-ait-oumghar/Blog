import { Component, inject } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { KeycloakService } from '../../core/services/keycloak.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  private apiService = inject(ApiService);

  keycloak = inject(KeycloakService);

  profile$ = this.apiService.getProfile();

  message$ = this.apiService.getUser();

}
