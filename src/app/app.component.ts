import { coerceBooleanProperty } from "@angular/cdk/coercion";
import { Platform } from "@angular/cdk/platform";
import { DOCUMENT } from "@angular/common";
import { Component, Inject, LOCALE_ID, OnInit, Renderer2 } from "@angular/core";
import {
  MatIconRegistry,
  SafeResourceUrlWithIconOptions,
} from "@angular/material/icon";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { Settings } from "luxon";
import { BehaviorSubject } from "rxjs";
import {
  ColorVariable,
  colorVariables,
} from "../@vex/components/config-panel/color-variables";
import { ColorSchemeName } from "../@vex/config/colorSchemeName";
import { VexConfigName } from "../@vex/config/config-name.model";
import { ConfigService } from "../@vex/config/config.service";
import { LayoutService } from "../@vex/services/layout.service";
import { NavigationService } from "../@vex/services/navigation.service";
import { SplashScreenService } from "../@vex/services/splash-screen.service";

@Component({
  selector: "vex-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent implements OnInit {
  private menuSubject = new BehaviorSubject<string>('');
  menu$ = this.menuSubject.asObservable();

  constructor(
    private configService: ConfigService,
    private renderer: Renderer2,
    private platform: Platform,
    @Inject(DOCUMENT) private document: Document,
    @Inject(LOCALE_ID) private localeId: string,
    private layoutService: LayoutService,
    private route: ActivatedRoute,
    private navigationService: NavigationService,
    private splashScreenService: SplashScreenService,
    private readonly matIconRegistry: MatIconRegistry,
    private readonly domSanitizer: DomSanitizer
  ) {
    Settings.defaultLocale = this.localeId;

    if (this.platform.BLINK) {
      this.renderer.addClass(this.document.body, "is-blink");
    }

    this.matIconRegistry.addSvgIconResolver(
      (
        name: string,
        namespace: string
      ): SafeResourceUrl | SafeResourceUrlWithIconOptions | null => {
        switch (namespace) {
          case "mat":
            return this.domSanitizer.bypassSecurityTrustResourceUrl(
              `assets/img/icons/material-design-icons/two-tone/${name}.svg`
            );

          case "logo":
            return this.domSanitizer.bypassSecurityTrustResourceUrl(
              `assets/img/icons/logos/${name}.svg`
            );

          case "flag":
            return this.domSanitizer.bypassSecurityTrustResourceUrl(
              `assets/img/icons/flags/${name}.svg`
            );
        }
      }
    );

    /**
     * Customize the template to your needs with the ConfigService
     * Example:
     *  this.configService.updateConfig({
     *    sidenav: {
     *      title: 'Custom App',
     *      imageUrl: '//placehold.it/100x100',
     *      showCollapsePin: false
     *    },
     *    footer: {
     *      visible: false
     *    }
     *  });
     */

    /**
     * Config Related Subscriptions
     * You can remove this if you don't need the functionality of being able to enable specific configs with queryParams
     * Example: example.com/?layout=apollo&style=default
     */
    this.route.queryParamMap.subscribe((queryParamMap) => {
      if (queryParamMap.has("layout")) {
        this.configService.setConfig(
          queryParamMap.get("layout") as VexConfigName
        );
      }

      if (queryParamMap.has("style")) {
        this.configService.updateConfig({
          style: {
            colorScheme: queryParamMap.get("style") as ColorSchemeName,
          },
        });
      }

      if (queryParamMap.has("primaryColor")) {
        const color: ColorVariable =
          colorVariables[queryParamMap.get("primaryColor")];

        if (color) {
          this.configService.updateConfig({
            style: {
              colors: {
                primary: color,
              },
            },
          });
        }
      }

      if (queryParamMap.has("rtl")) {
        this.configService.updateConfig({
          direction: coerceBooleanProperty(queryParamMap.get("rtl"))
            ? "rtl"
            : "ltr",
        });
      }
    });
  }
  setRole(role: string) {
    localStorage.setItem('lastClickedLabel', role);
    this.updateMenu(role);
  }

  ngOnInit() {
    const role = localStorage.getItem('lastClickedLabel');
    if (role) {
      this.updateMenu(role);
    }
  }
  updateMenu(role: string) {
    let menuItems = [];
    if (role === 'Parameters De Base') {
      menuItems = [
        {
          type: "subheading",
          label: "Gestion",
          children:

            [
              {
                type: "link",
                label: "Gestion Article",
                route: "pages/param-article/home",
                icon: "mat:inventory_2",
              },
              {
                type: "link",
                label: "Gestion Client",
                route: "pages/param-client/home",
                icon: "mat:people_alt",
              },
              {
                type: "link",
                label: "Gestion TVA",
                route: "pages/param-tva/home",
                icon: "mat:receipt",
              },
              {
                type: "link",
                label: "Gestion Catégorie",
                route: "pages/param-categorie/home",
                icon: "mat:category",
              },
              {
                type: "link",
                label: "Gestion Unité",
                route: "pages/param-unite/home",
                icon: "mat:straighten",
              },
              {
                type: "link",
                label: "Gestion Ordre Achat",
                route: "pages/param-ordre-achat/home",
                icon: "mat:shopping_cart_checkout",
              },
              {
                type: "link",
                label: "Gestion Code Article Equi",
                route: "pages/param-code-art-equi/home",
                icon: "mat:sync_alt",
              },
              {
                type: "link",
                label: "Gestion Famille Article",
                route: "pages/param-famille-article/home",
                icon: "mat:folder_special",
              },
              {
                type: "link",
                label: "Gestion Grand Famille",
                route: "pages/param-grand-famille/home",
                icon: "mat:folder_special",
              },
              
              {
                type: "link",
                label: "Gestion Ville ",
                route: "pages/param-ville/home",
                icon: "mat:location_city",
              },
              {
                type: "link",
                label: "Gestion Mode Reglement ",
                route: "pages/param-mode-reglement/home",
                icon: "mat:payments",
              },
              {
                type: "link",
                label: "Gestion Secteur ",
                route: "pages/param-secteur/home",
                icon: "mat:map",
              },
              {
                type: "link",
                label: "Gestion Fournisseur ",
                route: "pages/param-fournisseur/home",
                icon: "mat:local_shipping",
              },
            ]

        },
      ]

    } else if (role === 'Vente') {

      menuItems = [
        {
          type: "subheading",
          label: "vente",
          children: [
            {
              type: "link",
              label: "Devis",
              route: "pages/vente-devis/home",
              icon: "mat:insights",

            },

          ],
        },
      ]

    }else if(role === 'Caisse/Banque') {
      menuItems = [
        {
          type: "subheading",
          label: "Gestion Caisse Banque",
          children:

            [
              {
                type: "link",
                label: "Gestion Comptes",
                route: "pages/compte/home",
                icon: "mat:inventory_2",
              },
              {
                type: "link",
                label: "Gestion Type Comptes",
                route: "pages/type-compte/home",
                icon: "mat:inventory_2",
              },
               {
                type: "link",
                label: "Gestion  Versement",
                route: "pages/gestion-versement/home",
                icon: "mat:inventory_2",
              },
              {
                type: "link",
                label: "Gestion Retrait",
                route: "pages/gestion-retrait/home",
                icon: "mat:inventory",
              },
            ]

        },
      ]
    }
    this.navigationService.items = menuItems;
  }
}
/**
 * Add your own routes here
 */
//  if()

/**{
        type: "subheading",
        label: "Dashboards",
        children: [
          {
            type: "link",
            label: "Analytics",
            route: "/",
            icon: "mat:insights",
            routerLinkActiveOptions: { exact: true },
          },

          {
            type: 'link',
            label: 'Finance',
            route: '/',
            icon: 'mat:account_balance',
            routerLinkActiveOptions: { exact: true }
          },

        ],
      },
      {
        type: "subheading",
        label: "Apps",
        children: [
          {
            type: "link",
            label: "All-In-One Table",
            route: "/apps/aio-table",
            icon: "mat:assignment",
          },

          {
            type: "link",
            label: "Calendar",
            route: "/apps/calendar",
            icon: "mat:date_range",
            badge: {
              value: "12",
              bgClass: "bg-deep-purple",
              textClass: "text-deep-purple-contrast",
            },
          },
          {
            type: "link",
            label: "Chat",
            route: "/apps/chat",
            icon: "mat:chat",
            badge: {
              value: "16",
              bgClass: "bg-cyan",
              textClass: "text-cyan-contrast",
            },
          },
          {
            type: "link",
            label: "Mailbox",
            route: "/apps/mail",
            icon: "mat:mail",
          },
          {
            type: "dropdown",
            label: "Social",
            icon: "mat:person_outline",
            children: [
              {
                type: "link",
                label: "Profile",
                route: "/apps/social",
                routerLinkActiveOptions: { exact: true },
              },
              {
                type: "link",
                label: "Timeline",
                route: "/apps/social/timeline",
              },
            ],
          },

          {
            type: "dropdown",
            label: "Contacts",
            icon: "mat:contacts",
            children: [
              {
                type: "link",
                label: "List - Grid",
                route: "/apps/contacts/grid",
              },
              {
                type: "link",
                label: "List - Table",
                route: "/apps/contacts/table",
              },
            ],
          },

        ],
      },

      {
        type: "subheading",
        label: "Customize",
        children: [],
      },
      {
        type: "link",
        label: "Configuration",
        route: () => this.layoutService.openConfigpanel(),
        icon: "mat:settings",
      },**/
