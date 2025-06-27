import { Component, OnInit } from '@angular/core';
import { Link } from '../../@vex/interfaces/link.interface';
import { trackByRoute } from '../../@vex/utils/track-by';
import { fadeInUp400ms } from '../../@vex/animations/fade-in-up.animation';
import { stagger40ms } from '../../@vex/animations/stagger.animation';
import { AppComponent } from '../app.component';
import { Router } from '@angular/router';


@Component({
  selector: 'vex-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  animations: [
    stagger40ms,
    fadeInUp400ms
  ]
})
export class MenuComponent implements OnInit {

  constructor(
private appComponent : AppComponent,private router:Router
  ) {

  }
  links: (Link & { icon: string })[] = [
    {
      label: 'Parameters De Base',
      route: '/pages/param-article/home',
      icon: 'mat:store'

    },

    {
      label: 'Vente',
      route: '/pages/vente-devis/home',
      icon: 'mat:trending_up'
    },
    /**{
      label: 'Fabrication',
      route: '/apps/aio-table',
      icon: 'mat:settings'
    },**/
    {
      label: 'Caisse',
      route: '/modeCaisse',
      icon: 'mat:airplay'
    },
    /**{
      label: 'Finance',
      route: '/apps/aio-table',
      icon: 'mat:attach_money'
    }**/
  ];

  trackByRoute = trackByRoute;

  storeLinkLabel(label: string, route:any) {
    localStorage.setItem('lastClick', label)
    this.appComponent.setRole(label);
    this.router.navigateByUrl(route);
  }
 

  ngOnInit() {
  }

}
