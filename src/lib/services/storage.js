import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const METRICS_FILE = path.join(DATA_DIR, 'metrics.json');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (e) {}
}

// Metrics tracking
export async function addMetric(metric) {
  await ensureDataDir();
  let data;
  try {
    const file = await fs.readFile(METRICS_FILE, 'utf-8');
    data = JSON.parse(file);
  } catch (e) {
    data = { metrics: [], totals: { compute: 0, storage: 0, network: 0, cicd: 0, development: 0 } };
  }
  
  const entry = {
    id: Date.now().toString(),
    ...metric,
    createdAt: new Date().toISOString(),
  };
  
  data.metrics.unshift(entry);
  data.metrics = data.metrics.slice(0, 1000);
  
  // Update totals
  if (metric.category && metric.emissions) {
    data.totals[metric.category] = (data.totals[metric.category] || 0) + metric.emissions;
  }
  data.totals.total = Object.values(data.totals).reduce((a, b) => a + b, 0);
  
  await fs.writeFile(METRICS_FILE, JSON.stringify(data, null, 2));
  return entry;
}

export async function getMetrics(filter = {}) {
  await ensureDataDir();
  try {
    const file = await fs.readFile(METRICS_FILE, 'utf-8');
    const data = JSON.parse(file);
    
    let metrics = data.metrics;
    
    if (filter.category) {
      metrics = metrics.filter(m => m.category === filter.category);
    }
    if (filter.project) {
      metrics = metrics.filter(m => m.project === filter.project);
    }
    if (filter.startDate) {
      metrics = metrics.filter(m => new Date(m.createdAt) >= new Date(filter.startDate));
    }
    
    return { metrics, totals: data.totals };
  } catch (e) {
    return { metrics: [], totals: {} };
  }
}

export async function getMetricsSummary(days = 30) {
  const { metrics, totals } = await getMetrics({
    startDate: new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString(),
  });
  
  // Group by day
  const byDay = {};
  for (const m of metrics) {
    const day = m.createdAt.split('T')[0];
    if (!byDay[day]) {
      byDay[day] = { total: 0, count: 0 };
    }
    byDay[day].total += m.emissions || 0;
    byDay[day].count++;
  }
  
  // Group by category
  const byCategory = {};
  for (const m of metrics) {
    if (!byCategory[m.category]) {
      byCategory[m.category] = 0;
    }
    byCategory[m.category] += m.emissions || 0;
  }
  
  return {
    totals,
    byDay,
    byCategory,
    periodTotal: metrics.reduce((sum, m) => sum + (m.emissions || 0), 0),
    metricCount: metrics.length,
  };
}

// Projects
export async function getProjects() {
  await ensureDataDir();
  try {
    const file = await fs.readFile(PROJECTS_FILE, 'utf-8');
    return JSON.parse(file).projects;
  } catch (e) {
    return [];
  }
}

export async function addProject(project) {
  await ensureDataDir();
  let data;
  try {
    const file = await fs.readFile(PROJECTS_FILE, 'utf-8');
    data = JSON.parse(file);
  } catch (e) {
    data = { projects: [] };
  }
  
  const entry = {
    id: Date.now().toString(),
    ...project,
    createdAt: new Date().toISOString(),
  };
  
  data.projects.push(entry);
  await fs.writeFile(PROJECTS_FILE, JSON.stringify(data, null, 2));
  return entry;
}
