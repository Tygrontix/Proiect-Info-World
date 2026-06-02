import { Injectable } from '@angular/core';
import { Angajat } from '../../angajati/a/angajat.type';

@Injectable({
  providedIn: 'root',
})
export class AngajatiService {
  infoAngajat: Array<Angajat> = [
    {
      nume: 'Mihai Bendeac',
      varsta: 43,
      id: 0,
      userId: 0,
      completed: false, //nu am inteles pt ce este asta
      imagine: '/assets/imagini/mb.png',
    },
    {
      nume: 'Polonic Adrian',
      varsta: 27,
      id: 1,
      userId: 1,
      completed: false,
    },
    {
      nume: 'Stanciu Faraprenume',
      varsta: 31,
      id: 2,
      userId: 2,
      completed: false,
    },
    {
      nume: 'Vlad Tepeș',
      varsta: 595,
      id: 3,
      userId: 3,
      completed: false,
    },
    {
      nume: 'Alexandru Petre',
      varsta: 35,
      id: 4,
      userId: 4,
      completed: false,
    },
    {
      nume: 'Balasa Iustin',
      varsta: 20,
      id: 5,
      userId: 5,
      completed: false,
      imagine: '/assets/imagini/eu.png',
    },
  ];

}
