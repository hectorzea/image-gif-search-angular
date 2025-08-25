import { Component, inject, signal } from '@angular/core';
import { ListComponent } from '@images/components/list/list.component';
import { GiphyService } from '@images/services/Giphy.service';
import { GiphyApiResponse, Image } from '@images/interfaces';

@Component({
  selector: 'app-search',
  imports: [ListComponent],
  templateUrl: './search.component.html',
})
export default class SearchComponent {
  gifService = inject(GiphyService);
  gifs = signal<Image[]>([]);

  onSearch(value: string): void {
    console.log('Search value:', value);
    this.gifService.searchGifs(value).subscribe((resp) => {
      this.gifs.set(resp);
    });
  }
}
