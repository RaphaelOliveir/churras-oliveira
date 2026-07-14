import { ParticipantModel } from '@/models/participant.model';

interface RecalcResult {
  participants: ParticipantModel[];
  isConsistent: boolean;
  sum: number;
}

export function recalculateSplit(totalCost: number, participants: ParticipantModel[]): RecalcResult {
  const manuallySet = participants.filter((p) => p.valueManuallySet);
  const auto = participants.filter((p) => !p.valueManuallySet);

  const manualSum = manuallySet.reduce((s, p) => s + (p.individualValue ?? 0), 0);
  const remaining = totalCost - manualSum;
  const share = auto.length > 0 ? remaining / auto.length : 0;

  for (const p of auto) {
    p.individualValue = Number(share.toFixed(2));
  }

  const sum = participants.reduce((s, p) => s + (p.individualValue ?? 0), 0);
  const isConsistent = Math.abs(sum - totalCost) <= 0.05;

  return { participants, isConsistent, sum };
}
