import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-ttc-calculator',
  imports: [],
  templateUrl: './ttc-calculator.component.html',
  styleUrl: './ttc-calculator.component.css'
})
export class TtcCalculatorComponent {
  priceHT = signal<number>(0);
  tvaRate = signal<number>(18);
  quantity = signal<number>(1);
  
  discount = computed(() => {
    const q = this.quantity();
    if (q >= 10 && q <= 15) return 0.2;
    if (q > 15) return 0.3;
    return 0;
  });
  
  priceTTC = computed(() => {
    return this.priceHT() * this.quantity() * (1 - this.discount()) * (1 + this.tvaRate() / 100);
  });
  
  updatePriceHT(newPriceHT: string) {
    this.priceHT.set(Number(newPriceHT));
    return
  }
  
  updateTvaRate(newTvaRate: string) {
    this.tvaRate.set(Number(newTvaRate));
  }

  updateQuantity(newQuantity: string) {
    this.quantity.set(Number(newQuantity));
  }
}