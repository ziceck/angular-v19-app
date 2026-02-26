import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signal-example',
  imports: [],
  templateUrl: './signal-example.component.html',
  styleUrl: './signal-example.component.css'
})
export class SignalExampleComponent {
  // Writable signal
  count = signal(0);
  count2 = 0;

  // Computed signal (derived state)
  doubleCount = computed(() => this.count() * 2);
  doubleCount2 = 0;

  increment() {
    this.count.update(value => value + 1);
    this.count2 = this.count2 + 1;
    this.doubleCount2 = this.count2 * 2;
    console.log('count 2 changed.')
    // this.count.set(2);
  }

  constructor() {
    // Effect runs automatically when signal changes
    effect(() => {
      console.log('Count changed:', this.count());
    });
  }
}
