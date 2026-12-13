import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { requireRoles } from '@/lib/api-auth';
import { logAction } from '@/lib/audit';
import { toNum } from '@/lib/serializers';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const QuerySchema = z.object({
  active: z.coerce.boolean().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

const ServiceSchema = z.object({
  name: z.string().min(2, 'Service name is required'),
  description: z.string().optional(),
  price: z.coerce.number().nonnegative('Price must be a non-negative number'),
  active: z.coerce.boolean().default(true),
});

function serializeService(s: any) {
  return {
    id: s.id,
    name: s.name,
    description: s.description,
    price: toNum(s.price),
    active: s.active,
    createdAt: s.createdAt,
  };
}

async function requireAuth() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized: please log in' }, { status: 401 });
  }
  return session;
}

export async function GET(req: Request) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const { searchParams } = new URL(req.url);
  const parsed = QuerySchema.parse(Object.fromEntries(searchParams));

  const where: any = {};
  if (parsed.active !== undefined) where.active = parsed.active;
  if (parsed.search) {
    where.OR = [{ name: { contains: parsed.search } }, { description: { contains: parsed.search } }];
  }

  const [services, total] = await Promise.all([
    db.service.findMany({
      where,
      orderBy: { name: 'asc' },
      skip: (parsed.page - 1) * parsed.limit,
      take: parsed.limit,
    }),
    db.service.count({ where }),
  ]);

  return NextResponse.json({
    services: services.map(serializeService),
    pagination: {
      page: parsed.page,
      limit: parsed.limit,
      total,
      pages: Math.ceil(total / parsed.limit),
    },
  });
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (session instanceof NextResponse) return session;

  const roleErr = requireRoles(session, ['ADMIN']);
  if (roleErr) return roleErr;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = ServiceSchema.parse(body);

  const service = await db.service.create({
    data: {
      name: data.name,
      description: data.description || undefined,
      price: data.price,
      active: data.active,
    },
  });

  await logAction({
    userId: session.id,
    action: 'SERVICE_CREATE',
    entity: 'Service',
    entityId: service.id,
    details: `Added service ${service.name} ($${data.price})`,
  });

  return NextResponse.json({ service: serializeService(service) }, { status: 201 });
}
