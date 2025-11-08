import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  public isAdmin?: boolean;
  public isUser?: boolean;

  /*
  constructor(private tokenService: TokenStorageService) {}

  ngOnInit(): void {
    if (this.tokenService.getRole() === 'USER') {
      this.isUser = true;
      this.isAdmin = false;
    }
    if (this.tokenService.getRole() === 'ADMIN') {
      this.isUser = false;
      this.isAdmin = true;
    }
  }
  */
}
