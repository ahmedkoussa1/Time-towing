'use client';

import * as React from 'react';
import { cn } from '@/components/ui/Button';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'rounded-lg border border-line bg-card text-ink shadow-card',
        className
      )}
    />
  );
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      {...props}
      className={cn('flex flex-col space-y-1.5 p-6', className)}
    />
  );
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  className?: string;
}

export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      {...props}
      className={cn(
        'text-2xl font-semibold leading-none tracking-tight',
        className
      )}
    />
  );
}

export interface CardDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  className?: string;
}

export function CardDescription({
  className,
  ...props
}: CardDescriptionProps) {
  return (
    <p
      {...props}
      className={cn('text-sm text-muted-foreground', className)}
    />
  );
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div {...props} className={cn('p-6 pt-0', className)} />
  );
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex items-center gap-2 p-6 pt-0',
        className
      )}
    />
  );
}
