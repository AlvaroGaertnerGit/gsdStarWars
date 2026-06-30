import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SwapiService } from '../../services/swapi.service';
import { CursorService } from '../../services/cursor';
import { Person } from '../../models/person.interface';
import { PeopleListComponent } from '../../components/people-list/people-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FormsModule,
    PeopleListComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent implements OnInit {

  private readonly swapiService = inject(SwapiService);
  private readonly cursorService = inject(CursorService);
  people = signal<Person[]>([]);

  loading = signal(true);

  search = signal('');

  page = signal(1);

  readonly pageSize = 12;

  filteredPeople = computed(() => {

    const text = this.search().toLowerCase().trim();

    if (!text) {
      return this.people();
    }

    return this.people().filter(person =>
      person.name.toLowerCase().includes(text)
    );

  });

  totalPages = computed(() =>
    Math.ceil(this.filteredPeople().length / this.pageSize)
  );

  pagedPeople = computed(() => {

    const start = (this.page() - 1) * this.pageSize;

    return this.filteredPeople().slice(
      start,
      start + this.pageSize
    );

  });

  nextPage(): void {

    if (this.page() < this.totalPages()) {
      this.page.update(page => page + 1);
    }

  }

  previousPage(): void {

    if (this.page() > 1) {
      this.page.update(page => page - 1);
    }

  }

  onSearch(value: string): void {

    this.search.set(value);

    this.page.set(1);

  }

  ngOnInit(): void {

    this.swapiService.getPeople().subscribe(people => {

      this.people.set(people);

      this.loading.set(false);

    });
    this.cursorService.setColor('#FFE81F');

  }

}