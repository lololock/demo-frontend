import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';
console.log("MAIN TS CHARGÉ");
bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));