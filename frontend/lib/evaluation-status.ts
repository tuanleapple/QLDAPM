import { apiClient } from '@/lib/api-client';
import { EvaluationForm, FormType, InternshipProfile } from '@/types/api';

export type EvaluationProgressStatus = 'NOT_STARTED' | 'DRAFT' | 'SUBMITTED';

export async function fetchEvaluationStatusMap(
  profiles: InternshipProfile[],
  formType: FormType,
): Promise<Record<string, EvaluationProgressStatus>> {
  const eligible = profiles.filter((p) =>
    ['APPROVED', 'REPORT_SUBMITTED'].includes(p.status),
  );

  const entries = await Promise.all(
    eligible.map(async (p): Promise<[string, EvaluationProgressStatus]> => {
      try {
        const forms = await apiClient.get<EvaluationForm[]>(
          `/evaluations/profiles/${p.id}/forms`,
        );
        const target = forms?.find((f) => f.formType === formType) || forms?.[0];
        if (!target) return [p.id, 'NOT_STARTED'];
        return [p.id, target.status === 'SUBMITTED' ? 'SUBMITTED' : 'DRAFT'];
      } catch {
        return [p.id, 'NOT_STARTED'];
      }
    }),
  );

  return Object.fromEntries(entries);
}

export function getEvaluationBadgeInfo(
  status: EvaluationProgressStatus | undefined,
  defaultActionLabel: string,
) {
  switch (status) {
    case 'SUBMITTED':
      return {
        label: 'Đã chấm xong',
        variant: 'success' as const,
        actionLabel: 'Xem điểm đã nộp',
        isSubmitted: true,
      };
    case 'DRAFT':
      return {
        label: 'Đang lưu nháp',
        variant: 'warning' as const,
        actionLabel: 'Tiếp tục chấm',
        isSubmitted: false,
      };
    case 'NOT_STARTED':
    default:
      return {
        label: 'Chưa chấm',
        variant: 'info' as const,
        actionLabel: defaultActionLabel,
        isSubmitted: false,
      };
  }
}
