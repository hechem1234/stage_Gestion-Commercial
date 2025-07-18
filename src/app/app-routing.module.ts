import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { QuicklinkModule, QuicklinkStrategy } from 'ngx-quicklink';
import { VexRoutes } from '../@vex/interfaces/vex-route.interface';
import { CustomLayoutComponent } from './custom-layout/custom-layout.component';

const routes: VexRoutes = [
  // {
  //   path: '',
  //   loadChildren: () => import('./pages/pages/auth/login/login.module').then(m => m.LoginModule),
  // },
  // {
  //   path: 'register',
  //   loadChildren: () => import('./pages/pages/auth/register/register.module').then(m => m.RegisterModule),
  // },
  // {
  //   path: 'forgot-password',
  //   loadChildren: () => import('./pages/pages/auth/forgot-password/forgot-password.module').then(m => m.ForgotPasswordModule),
  // },
  {
    path: '',
    loadChildren: () => import('./menu/menu.module').then(m => m.MenuModule),
  },

  {
    path: '',
    component: CustomLayoutComponent,
    children: [
      {
        path: 'dashboards/analytics',
        redirectTo: '/',
        pathMatch: 'full'
      },
      {
        path: '',
        loadChildren: () => import('./pages/dashboards/dashboard-analytics/dashboard-analytics.module').then(m => m.DashboardAnalyticsModule),
      },
      {
        path: 'apps',
        children: [
          {
            path: 'chat',
            loadChildren: () => import('./pages/apps/chat/chat.module').then(m => m.ChatModule),
            data: {
              toolbarShadowEnabled: true
            }
          },
          {
            path: 'mail',
            loadChildren: () => import('./pages/apps/mail/mail.module').then(m => m.MailModule),
            data: {
              toolbarShadowEnabled: true,
              scrollDisabled: true
            }
          },
          {
            path: 'social',
            loadChildren: () => import('./pages/apps/social/social.module').then(m => m.SocialModule)
          },
          {
            path: 'contacts',
            loadChildren: () => import('./pages/apps/contacts/contacts.module').then(m => m.ContactsModule)
          },
          {
            path: 'calendar',
            loadChildren: () => import('./pages/apps/calendar/calendar.module').then(m => m.CalendarModule),
            data: {
              toolbarShadowEnabled: true
            }
          },
          {
            path: 'aio-table',
            loadChildren: () => import('./pages/apps/aio-table/aio-table.module').then(m => m.AioTableModule),
          },


        ]
      },
      {
        path: 'pages',
        children: [
          {
            path: 'gestion-retrait',
            loadChildren: () => import('./pages/caisse-banque/gestion-retrait/retrait.module').then(m => m.RetraitModule),
          },
           {
            path: 'gestion-versement',
            loadChildren: () => import('./pages/caisse-banque/versement/versement.module').then(m => m.VersementModule),
          },
          {
            path: 'compte',
            loadChildren: () => import('./pages/caisse-banque/gestion-compte/gestion-compte.module').then(m => m.GestionCompteModule),
          },
          {
            path: 'type-compte',
            loadChildren: () => import('./pages/caisse-banque/gestion-type-compte/gestion-type-compte.module').then(m => m.GestionTypeCompteModule),
          },
          {
            path: 'param-article',
            loadChildren: () => import('./pages/parametre/gestion-article/gestion-article.module').then(m => m.GestionArticleModule)
          },
          {
            path: 'param-client',
            loadChildren: () => import('./pages/parametre/gestion-client/gestion-client.module').then(m => m.GestionClientModule)
          },

          {
            path: 'param-tva',
            loadChildren: () => import('./pages/parametre/gestion-tva/gestion-tva.module').then(m => m.GestionTvaModule)
          },
          {
            path: 'param-categorie',
            loadChildren: () => import('./pages/parametre/gestion-categorie/gestion-categorie.module').then(m => m.GestionCategorieModule)
          },
          {
            path: 'param-unite',
            loadChildren: () => import('./pages/parametre/gestion-unite/gestion-unite.module').then(m => m.GestionUniteModule)
          },
          {
            path: 'param-ordre-achat',
            loadChildren: () => import('./pages/parametre/gestion-ordre-achat/gestion-ordre-achat.module').then(m => m.GestionOrdreAchatModule)
          },
          {
            path: 'param-code-art-equi',
            loadChildren: () => import('./pages/parametre/gestion-code-art-equi/gestion-code-art-equi.module').then(m => m.GestionCodeArtEquiModule)
          },
          {
            path: 'param-famille-article',
            loadChildren: () => import('./pages/parametre/gestion-famille-article/gestion-famille-article.module').then(m => m.GestionFamilleArticleModule)
          },
          {
            path: 'param-grand-famille',
            loadChildren: () => import('./pages/parametre/gestion-grand-famille/gestion-grand-famille.module').then(m => m.GestionGrandFamilleModule)
          },
          {
            path: 'param-fournisseur',
            loadChildren: () => import('./pages/parametre/gestion-fournisseur/gestion-fournisseur.module').then(m => m.GestionFournisseurModule)
          },
          {
            path: 'param-ville',
            loadChildren: () => import('./pages/parametre/gestion-ville/gestion-ville.module').then(m => m.GestionVilleModule)
          },
          {
            path: 'param-secteur',
            loadChildren: () => import('./pages/parametre/gestion-secteur/gestion-secteur.module').then(m => m.GestionSecteurModule)
          },
          {
            path: 'param-mode-reglement',
            loadChildren: () => import('./pages/parametre/gestion-mode-reglement/gestion-mode-reglement.module').then(m => m.GestionModeReglementModule)
          },
          {
            path: 'vente-devis',
            loadChildren: () => import('./pages/vente/devis/devis.module').then(m => m.DevisModule)
          },




          // {
          //   path: 'error-404',
          //   loadChildren: () => import('./pages/pages/errors/error-404/error-404.module').then(m => m.Error404Module)
          // },
          // {
          //   path: 'error-500',
          //   loadChildren: () => import('./pages/pages/errors/error-500/error-500.module').then(m => m.Error500Module)
          // }
        ]

      },


      // {
      //   path: '**',
      //   loadChildren: () => import('./pages/pages/errors/error-404/error-404.module').then(m => m.Error404Module)
      // }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    preloadingStrategy: QuicklinkStrategy,
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled'
  })],
  exports: [RouterModule, QuicklinkModule]
})
export class AppRoutingModule {
}
