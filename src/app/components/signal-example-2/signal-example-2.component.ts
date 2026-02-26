import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-compare',
  templateUrl: './signal-example-2.component.html',
})
export class SignalExample2Component {

  // --------------------------
  // Shared data
  // --------------------------
  items = Array.from({ length: 10000 }, (_, i) => `Item ${i}`);

  // --------------------------
  // 🔴 Normal Angular Style
  // --------------------------
  searchNormal = '';
  showNormal = false;

  get filteredNormal() {
    console.log('🔴 Filtering NORMAL...');
    return this.items.filter(item =>
      item.includes(this.searchNormal)
    );
  }

  // --------------------------
  // 🟢 Signals Style
  // --------------------------
  searchSignal = signal('');
  showSignal = signal(false);

  filteredSignal = computed(() => {
    console.log('🟢 Filtering SIGNAL...');
    return this.items.filter(item =>
      item.includes(this.searchSignal())
    );
  });

  // --------------------------
  // Actions
  // --------------------------
  onSearch(value: string) {
    this.searchNormal = value;
    this.searchSignal.set(value);
  }

  toggle() {
    this.showNormal = !this.showNormal;
    this.showSignal.update(v => !v);
  }
}
