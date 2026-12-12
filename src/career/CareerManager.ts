export interface CareerProfile {
  id: string;
  agencyName: string;
  funds: number;
  reputation: number;
  createdAt: number;
}

export class CareerManager {
  private profile: CareerProfile | null = null;

  createCareer(agencyName: string, startingFunds = 100_000): CareerProfile {
    const cleanName = agencyName.trim();
    if (!cleanName) throw new Error("O nome da agência não pode ficar vazio.");
    this.profile = {
      id: crypto.randomUUID(),
      agencyName: cleanName,
      funds: startingFunds,
      reputation: 0,
      createdAt: Date.now()
    };
    return this.getProfile();
  }

  getProfile(): CareerProfile {
    if (!this.profile) throw new Error("Nenhuma carreira foi criada.");
    return structuredClone(this.profile);
  }

  addFunds(amount: number): void {
    if (!Number.isFinite(amount)) throw new Error("Valor financeiro inválido.");
    const profile = this.getProfile();
    profile.funds += amount;
    this.profile = profile;
  }
}
