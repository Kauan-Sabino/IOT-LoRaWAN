import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // <--- 1. IMPORTE RouterOutlet

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. ADICIONE RouterOutlet ao array imports
  imports: [RouterOutlet], 
  template: `
    <router-outlet></router-outlet>
  `,
  styleUrls: ['./app.scss']
})
export class AppComponent {
  title = 'protocolo_IOT_att';
}