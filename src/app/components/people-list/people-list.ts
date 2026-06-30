import { Component, input } from '@angular/core';
import { Person } from '../../models/person.interface';
import { PeopleCardComponent } from '../people-card/people-card';

@Component({
  selector: 'app-people-list',
  standalone: true,
  imports: [PeopleCardComponent],
  templateUrl: './people-list.html',
  styleUrl: './people-list.scss'
})
export class PeopleListComponent {

  people = input.required<Person[]>();

}