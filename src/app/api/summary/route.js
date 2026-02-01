import { NextResponse } from 'next/server';
import { getMetricsSummary } from '@/lib/services/storage';
import { calculateEquivalents } from '@/lib/services/emissions';
import { analyzeCarbonData } from '@/lib/services/openai';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get('days') || '30');

    const summary = await getMetricsSummary(days);
    summary.equivalents = calculateEquivalents(summary.periodTotal);

    // Add AI insights if available
    if (process.env.OPENAI_API_KEY && summary.metricCount > 5) {
      try {
        const insights = await analyzeCarbonData(summary);
        summary.aiInsights = insights;
      } catch (e) {
        console.error('AI analysis failed:', e);
      }
    }

    return NextResponse.json(summary);
  } catch (error) {
    console.error('Get summary error:', error);
    return NextResponse.json(
      { error: 'Failed to get summary' },
      { status: 500 }
    );
  }
}
