import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ListComponent } from '@images/components/list/list.component';
import { GiphyService } from '@images/services/Giphy.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-history',
  imports: [ListComponent],
  templateUrl: './history.component.html',
})
export default class HistoryComponent {
  gifService = inject(GiphyService);
  query = toSignal(
    inject(ActivatedRoute).params.pipe(map((params) => params['query']))
  );

  gifsByKey = computed(() => this.gifService.getHistoryGifs(this.query()));
}
