import { Component, inject, OnInit, signal } from '@angular/core';
import { AngajatiService } from '../services/angajati/angajati.service';
import { Angajat } from './a/angajat.type';

@Component({
  selector: 'app-angajati',
  imports: [],
  templateUrl: './angajati.html',
  styleUrl: './angajati.css',
  providers: [AngajatiService]
})
export class Angajati implements OnInit {
  angajatiService = inject(AngajatiService);
  InfoAngajat = signal<Array<Angajat>>([]);

  ngOnInit(): void {
    this.InfoAngajat.set(this.angajatiService.infoAngajat);
  }
}
