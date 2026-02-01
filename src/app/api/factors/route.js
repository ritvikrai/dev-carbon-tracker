import { NextResponse } from 'next/server';
import { EMISSION_FACTORS, EQUIVALENTS } from '@/lib/services/emissions';

export async function GET() {
  return NextResponse.json({
    emissionFactors: EMISSION_FACTORS,
    equivalents: EQUIVALENTS,
    categories: Object.keys(EMISSION_FACTORS),
  });
}
