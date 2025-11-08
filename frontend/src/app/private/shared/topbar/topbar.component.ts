import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.css']
})
export class TopbarComponent implements OnInit {
  public currentUser: { fullname: string } = { fullname: '' };
  public appName: string = 'Pléiades Knowledge';
  public notification: any;
  public isAdmin: boolean = false;
  public isUser: boolean = false;

  ngOnInit(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        try {
          const user = JSON.parse(stored);
          this.currentUser.fullname = user.fullname || '';
          this.isAdmin = user.role === 'ADMIN';
          this.isUser = user.role === 'USER';
        } catch {
          // Defaults
        }
      }
    }
  }
}
