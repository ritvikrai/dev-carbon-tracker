import { NextResponse } from 'next/server';
import { EMISSION_FACTORS, calculateEquivalents, getRegionMultiplier } from '@/lib/services/emissions';
import { addMetric, getMetrics } from '@/lib/services/storage';

export async function POST(request) {
  try {
    const { category, type, amount, unit, project, region, description } = await request.json();

    if (!category || !type || amount === undefined) {
      return NextResponse.json(
        { error: 'Category, type, and amount required' },
        { status: 400 }
      );
    }

    // Calculate emissions
    let emissions = 0;
    const factors = EMISSION_FACTORS[category];
    
    if (factors && factors[type]) {
      const factor = factors[type];
      const regionMultiplier = region ? getRegionMultiplier(region) : 1;
      emissions = factor * amount * regionMultiplier;
    } else {
      // Generic estimate
      emissions = amount * 0.01;
    }

    const metric = await addMetric({
      category,
      type,
      amount,
      unit,
      emissions,
      project,
      region,
      description,
      equivalents: calculateEquivalents(emissions),
    });

    return NextResponse.json({
      success: true,
      metric,
    });
  } catch (error) {
    console.error('Track metric error:', error);
    return NextResponse.json(
      { error: 'Failed to track metric', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const project = searchParams.get('project');
    const startDate = searchParams.get('startDate');

    const data = await getMetrics({ category, project, startDate });
    return NextResponse.json(data);
  } catch (error) {
    console.error('Get metrics error:', error);
    return NextResponse.json(
      { error: 'Failed to get metrics' },
      { status: 500 }
    );
  }
}
