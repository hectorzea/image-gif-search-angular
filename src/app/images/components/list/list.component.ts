import { Component, input } from '@angular/core';
import { ListItemComponent } from '../list-item/list-item.component';
import { Image } from '@images/interfaces';

@Component({
  selector: 'app-images-list',
  imports: [ListItemComponent],
  templateUrl: './list.component.html',
})
export class ListComponent {
  gifs = input.required<Image[]>();
}
