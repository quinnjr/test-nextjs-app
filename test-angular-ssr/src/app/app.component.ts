import type { User } from '@prisma/client';
import { ChangeDetectionStrategy, Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  public title = 'test-angular-ssr';
  public users?: Observable<User[]>;

  private readonly platformId = inject(PLATFORM_ID);

  constructor(private readonly http: HttpClient) {}

  public ngOnInit() {
    // There is no document while Angular renders on the server.
    if (isPlatformBrowser(this.platformId)) {
      initFlowbite();
    }

    this.users = this.http.get<User[]>('http://localhost:3000/api/users');
  }
}
