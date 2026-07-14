import { recalculateSplit } from '@/domain/split-calculator';
import { ParticipantModel } from '@/models/participant.model';

describe('split-calculator', () => {
  it('should calculate an equal split for all participants if none are manually set', () => {
    const participants = [
      { individualValue: null, valueManuallySet: false },
      { individualValue: null, valueManuallySet: false },
      { individualValue: null, valueManuallySet: false },
    ] as ParticipantModel[];

    const totalCost = 300;
    const result = recalculateSplit(totalCost, participants);

    expect(result.isConsistent).toBe(true);
    expect(result.sum).toBe(300);
    expect(result.participants[0].individualValue).toBe(100);
    expect(result.participants[1].individualValue).toBe(100);
    expect(result.participants[2].individualValue).toBe(100);
  });

  it('should respect manually set values and split the remainder among the others', () => {
    const participants = [
      { individualValue: 150, valueManuallySet: true },
      { individualValue: null, valueManuallySet: false },
      { individualValue: null, valueManuallySet: false },
    ] as ParticipantModel[];

    const totalCost = 300;
    const result = recalculateSplit(totalCost, participants);

    expect(result.isConsistent).toBe(true);
    expect(result.sum).toBe(300);
    expect(result.participants[0].individualValue).toBe(150);
    expect(result.participants[1].individualValue).toBe(75);
    expect(result.participants[2].individualValue).toBe(75);
  });

  it('should handle decimal values properly', () => {
    const participants = [
      { individualValue: null, valueManuallySet: false },
      { individualValue: null, valueManuallySet: false },
      { individualValue: null, valueManuallySet: false },
    ] as ParticipantModel[];

    const totalCost = 100;
    const result = recalculateSplit(totalCost, participants);

    expect(result.participants[0].individualValue).toBe(33.33);
    expect(result.participants[1].individualValue).toBe(33.33);
    expect(result.participants[2].individualValue).toBe(33.33);
    expect(result.sum).toBe(99.99);
    expect(result.isConsistent).toBe(true);
  });
});
