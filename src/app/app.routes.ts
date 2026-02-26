import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'signals',
    loadComponent: () =>
      import('../app/components/signal-example/signal-example.component')
        .then(c => c.SignalExampleComponent)
  },
  {
    path: 'signals2',
    loadComponent: () =>
      import('../app/components/signal-example-2/signal-example-2.component')
        .then(c => c.SignalExample2Component)
  }
];
