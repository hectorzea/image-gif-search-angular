import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyApiResponse, Image } from '@images/interfaces';
import { ImageMapper } from '@images/mapper/image.mapper';
import { map, Observable, tap } from 'rxjs';

const loadFromLocalStorage = (): Record<string, Image[]> => {
  const searchHistory = localStorage.getItem('searchHistory') ?? '';
  return searchHistory ? JSON.parse(searchHistory) : {};
};

@Injectable({
  providedIn: 'root',
})
export class GiphyService {
  private http = inject(HttpClient);
  public trendingPage = signal(0);
  trendingGifs = signal<Image[]>([]);
  trendingGifsLoading = signal(false);

  trendingGifsGroup = computed<Image[][]>(() => {
    const groups = [];
    for (let i = 0; i < this.trendingGifs().length; i += 3) {
      groups.push(this.trendingGifs().slice(i, i + 3));
    }
    return groups;
  });
  searchHistory = signal<Record<string, Image[]>>(loadFromLocalStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  saveToLocalStorage = effect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory()));
  });

  constructor() {
    this.loadTrendingGifs();
  }
  loadTrendingGifs() {
    if (this.trendingGifsLoading()) return;
    this.trendingGifsLoading.set(true);

    this.http
      .get<GiphyApiResponse>(`${environment.giphyApiUrl}gifs/trending`, {
        params: {
          api_key: environment.giphyApiKey,
          limit: '25',
          offset: this.trendingPage() * 20,
        },
      })
      .subscribe((resp) => {
        const formatedResponse = ImageMapper.mapGiphyItemsToImages(resp.data);
        this.trendingGifs.update((currentGifs) => [
          ...currentGifs,
          ...formatedResponse,
        ]);
        this.trendingPage.update((page) => page + 1);
        this.trendingGifsLoading.set(false);
      });
  }

  searchGifs(query: string): Observable<Image[]> {
    return this.http
      .get<GiphyApiResponse>(`${environment.giphyApiUrl}gifs/search`, {
        params: { api_key: environment.giphyApiKey, limit: '25', q: query },
      })
      .pipe(
        map(({ data }) => data),
        map((items) => ImageMapper.mapGiphyItemsToImages(items)),
        tap((items) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLowerCase()]: items,
          }));
        })
      );
  }

  getHistoryGifs(query: string) {
    return this.searchHistory()[query] ?? '';
  }
}
