import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// bootstrapApplication(InvoiceComponent, appConfig) y poner en el index.html <app-invoice></app-invoice> para probar el componente de factura
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
