'use client';

import { useLocale } from '@/hooks/useLocale';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';

interface ServiceCardProps {
  key: string;
  descKey: string;
  icon: string;
}

export function ServiceCard({ key: transKey, descKey, icon }: ServiceCardProps) {
  const { t } = useLocale();

  return (
    <Card className="p-6 hover:border-primary transition">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
        <span className="text-xl">{icon}</span>
      </div>
      <CardTitle className="text-lg">{t(transKey)}</CardTitle>
      <CardContent className="pt-0">
        <p className="text-muted text-sm leading-relaxed">{t(descKey)}</p>
      </CardContent>
    </Card>
  );
}
