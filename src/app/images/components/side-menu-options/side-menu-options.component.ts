import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GiphyService } from '@images/services/Giphy.service';

interface SideMenuOption {
  label: string;
  sublabel: string;
  icon: string;
  router: string;
}

@Component({
  selector: 'app-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
})
export class SideMenuOptionsComponent {
  gifService = inject(GiphyService);
  menuOptions: SideMenuOption[] = [
    {
      icon: 'fa-solid fa-search',
      label: 'Search',
      sublabel: 'Search images',
      router: '/dashboard/search',
    },
    {
      icon: 'fa-solid fa-image',
      label: 'Trending',
      sublabel: 'Trending images',
      router: '/dashboard/trending',
    },
  ];
}
