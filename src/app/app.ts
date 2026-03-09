import { Component, OnInit } from '@angular/core';
import { ApiService } from './api.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  message = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getHello().subscribe(res => {
      console.log("Réponse backend :", res);
      this.message = res.message;
      console.log("Valeur message dans le composant :", this.message);
    });
  }
}

console.log("Composant utilisé :", AppComponent);
