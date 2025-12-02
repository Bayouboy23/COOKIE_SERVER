export class GrowthEngine {
  constructor() {
    this.level = 1;
    this.experience = 0;
  }

  update(personalityState: any) {
    const gain = personalityState.energyLevel * 5;
    this.experience += gain;

    if (this.experience >= this.level * 20) {
      this.level++;
      this.experience = 0;
    }

    return {
      level: this.level,
      exp: this.experience,
    };
  }
}
