import React from 'react';
import { KpiCard } from '../components/KpiCard';
import {
  SalesLineChart, RevenueBarChart, ForecastAreaChart, DemandHBarChart
} from '../components/Charts';

const SALES_DATA = [
  { month: 'Nov', sales: 42, forecast: null },
  { month: 'Dec', sales: 58, forecast: null },
  { month: 'Jan', sales: 51, forecast: null },
  { month: 'Feb', sales: 68, forecast: null },
  { month: 'Mar', sales: 74, forecast: null },
  { month: 'Apr', sales: 85, forecast: null },
  { month: 'May', sales: 91, forecast: 88 },
  { month: 'Jun', sales: 103, forecast: 105 },
  { month: 'Jul', sales: null, forecast: 118 },
  { month: 'Aug', sales: null, forecast: 132 },
];

const REVENUE_DATA = [
  { month: 'Jan', revenue: 1.2 },
  { month: 'Feb', revenue: 1.4 },
  { month: 'Mar', revenue: 1.6 },
  { month: 'Apr', revenue: 1.9 },
  { month: 'May', revenue: 2.1 },
  { month: 'Jun', revenue: 2.4 },
];

const FORECAST_DATA = [
  { month: 'Jul', optimistic: 2.7, base: 2.4, conservative: 2.1 },
  { month: 'Aug', optimistic: 3.0, base: 2.7, conservative: 2.3 },
  { month: 'Sep', optimistic: 3.3, base: 3.0, conservative: 2.6 },
  { month: 'Oct', optimistic: 3.6, base: 3.2, conservative: 2.8 },
  { month: 'Nov', optimistic: 3.9, base: 3.5, conservative: 3.0 },
  { month: 'Dec', optimistic: 4.2, base: 3.8, conservative: 3.2 },
];

const DEMAND_DATA = [
  { category: 'Electronics', demand: 88 },
  { category: 'Home Goods', demand: 76 },
  { category: 'Beauty', demand: 79 },
  { category: 'Sports', demand: 83 },
  { category: 'Fashion', demand: 72 },
  { category: 'Toys', demand: 54 },
];

export default function Dashboard({ navigate }) {
  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Good morning, Ruhaan 👋</h1>
        <p style={{ color: 'var(--text2)', marginTop: 4, fontSize: 14 }}>Here's your product intelligence summary for today — Jun 11, 2026.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid-4 mb-20">
        <KpiCard
          label="Success Probability"
          value="87%" icon="◎"
          change="+4.2% vs last week"
          gradColor="var(--grad1)" glowColor="#00D4FF"
          onClick={() => navigate('predictions')}
        />
        <KpiCard
          label="Sentiment Score"
          value="78" suffix="/100" icon="☺"
          change="Positive trend"
          gradColor="var(--grad2)"
          glowColor="#7B2FFF"
          onClick={() => navigate('sentiment')}
        />
        <KpiCard
          label="Opportunity Score"
          value="92" suffix="/100" icon="⬆"
          change="High demand window"
          gradColor="var(--grad3)"
          glowColor="#00E5A0"
        />
        <KpiCard
          label="Competitor Threat"
          value="43%" icon="⚠"
          change="Medium risk level" changeDir="down"
          gradColor="linear-gradient(135deg,#FF2D78,#FF8A00)"
          glowColor="#FF2D78"
          onClick={() => navigate('competitors')}
        />
      </div>

      {/* Secondary KPIs */}
      <div className="grid-2 mb-20">
        <KpiCard
          label="Predicted Revenue (30d)"
          value="2.4" suffix="M" icon="💰"
          change="+18% above baseline"
          gradColor="var(--grad3)"
          glowColor="#00E5A0"
        />
        <KpiCard
          label="Risk Score"
          value="22" suffix="/100" icon="⚡"
          change="Low risk — good to launch"
          gradColor="linear-gradient(135deg,#00D4FF,#7B2FFF)"
          glowColor="#7B2FFF"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid-2 mb-20">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div className="section-title">Sales Trend</div>
              <div className="section-sub">Last 8 months + forecast</div>
            </div>
            <span className="badge badge-cyan">Live</span>
          </div>
          <div style={{ height: 220 }}>
            <SalesLineChart data={SALES_DATA} />
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: 12, color: 'var(--text2)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, height: 3, background: '#00D4FF', display: 'inline-block', borderRadius: 2 }} /> Actual
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, height: 3, background: '#7B2FFF', display: 'inline-block', borderRadius: 2 }} /> Forecast
            </span>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div className="section-title">Market Demand Index</div>
              <div className="section-sub">By product category</div>
            </div>
            <span className="badge badge-purple">AI</span>
          </div>
          <div style={{ height: 220 }}>
            <DemandHBarChart data={DEMAND_DATA} />
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div className="section-title">Revenue History</div>
              <div className="section-sub">Monthly actuals Jan–Jun 2026</div>
            </div>
            <span className="badge badge-green">+18%</span>
          </div>
          <div style={{ height: 220 }}>
            <RevenueBarChart data={REVENUE_DATA} />
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
            <div>
              <div className="section-title">Revenue Forecast</div>
              <div className="section-sub">Jul–Dec 2026 projection</div>
            </div>
          </div>
          <div style={{ height: 220 }}>
            <ForecastAreaChart data={FORECAST_DATA} />
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: 12, color: 'var(--text2)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, height: 3, background: '#00E5A0', display: 'inline-block', borderRadius: 2 }} /> Optimistic
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, height: 3, background: '#00D4FF', display: 'inline-block', borderRadius: 2 }} /> Base Case
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, height: 2, background: '#4A5568', display: 'inline-block', borderRadius: 2 }} /> Conservative
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
