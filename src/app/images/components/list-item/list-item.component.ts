import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-images-list-item',
  imports: [],
  templateUrl: './list-item.component.html',
})
export class ListItemComponent {
  imageUrl = input.required<string>();
}
