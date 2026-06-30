import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../../models/person.interface';

@Component({
  selector: 'app-people-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './people-card.html',
  styleUrl: './people-card.scss'
})
export class PeopleCardComponent {

  person = input.required<Person>();

}