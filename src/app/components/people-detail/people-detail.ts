import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Person } from '../../models/person.interface';
import { SwapiService } from '../../services/swapi.service';
import { CursorService } from '../../services/cursor';

@Component({
  selector: 'app-people-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './people-detail.html',
  styleUrl: './people-detail.scss'
})
export class PeopleDetailComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);

  private readonly swapi = inject(SwapiService);
  private readonly cursorService = inject(CursorService);

  person = signal<Person | undefined>(undefined);
  private getLightsaberColor(name: string): string {

  const jedis = [
    'Luke Skywalker',
    'Yoda',
    'Obi-Wan Kenobi',
    'Qui-Gon Jinn',
    'Mace Windu',
    'Ahsoka Tano'
  ];

  const siths = [
    'Darth Vader',
    'Darth Maul',
    'Palpatine',
    'Count Dooku',
    'Kylo Ren',
    'Snoke'
  ];

  if (jedis.includes(name)) {
    return '#00FF66';
  }

  if (siths.includes(name)) {
    return '#FF2E2E';
  }

  return '#3FA9F5';

}
  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.swapi.getPerson(id).subscribe(person => {

    this.person.set(person);

    if (person) {

      this.cursorService.setColor(
        this.getLightsaberColor(person.name)
      );

    }

});

  }

}