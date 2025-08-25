import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { GiphyService } from '@images/services/Giphy.service';
import { ScrollStateService } from '@shared/services/scroll-state.service';

export interface Image {
  id: number;
  title: string;
  url: string;
}

@Component({
  selector: 'app-trending',
  templateUrl: './trending.component.html',
})
export default class TrendingComponent implements AfterViewInit {
  gifService = inject(GiphyService);
  scrollStateService = inject(ScrollStateService);
  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');
  gifs: Image[] = [];

  ngAfterViewInit() {
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    if (!scrollDiv) return;

    scrollDiv.scrollTop = this.scrollStateService.trendingScrollState();
  }

  onScroll(event: Event) {
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    if (!scrollDiv) return;
    const scrollTop = scrollDiv.scrollTop;
    const clientHeight = scrollDiv.clientHeight;
    const scrollheight = scrollDiv.scrollHeight;

    const isAtBottom = scrollTop + clientHeight + 150 >= scrollheight;
    this.scrollStateService.trendingScrollState.set(scrollTop);

    if (isAtBottom) {
      this.gifService.loadTrendingGifs();
    }
  }
}
