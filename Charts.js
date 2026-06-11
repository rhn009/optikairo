import React from 'react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const TOOLTIP_STYLE = {
  contentStyle: { background: '#111827', border: '1px solid #1E2D4E', borderRadius: 8, fontSize: 12, color: '#F0F4FF' },
  itemStyle: { color: '#8B9CC8' },
  cursor: { stroke: 'rgba(255,255,255,0.08)' },
};

const AXIS_STYLE = { fill: '#8B9CC8', fontSize: 11 };
const GRID_STYLE = { stroke: 'rgba(255,255,255,0.05)', strokeDasharray: '3 3' };

export function SalesLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="gradPurple" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7B2FFF" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#7B2FFF" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="month" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Area type="monotone" dataKey="sales" stroke="#00D4FF" strokeWidth={2.5} fill="url(#gradCyan)" dot={{ fill: '#00D4FF', r: 3, strokeWidth: 0 }} name="Actual Sales" />
        <Area type="monotone" dataKey="forecast" stroke="#7B2FFF" strokeWidth={2} strokeDasharray="5 4" fill="url(#gradPurple)" dot={false} name="Forecast" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function RevenueBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#7B2FFF" />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="month" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
        <Tooltip {...TOOLTIP_STYLE} formatter={v => [`$${v}M`, 'Revenue']} />
        <Bar dataKey="revenue" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ForecastAreaChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="optGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00E5A0" stopOpacity={0.15} />
            <stop offset="100%" stopColor="#00E5A0" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="month" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
        <Tooltip {...TOOLTIP_STYLE} formatter={v => [`$${v}M`, '']} />
        <Area type="monotone" dataKey="optimistic" stroke="#00E5A0" strokeWidth={2} fill="url(#optGrad)" dot={false} name="Optimistic" />
        <Area type="monotone" dataKey="base" stroke="#00D4FF" strokeWidth={2.5} fill="url(#baseGrad)" dot={{ fill: '#00D4FF', r: 3, strokeWidth: 0 }} name="Base Case" />
        <Area type="monotone" dataKey="conservative" stroke="#4A5568" strokeWidth={1.5} strokeDasharray="4 4" fill="none" dot={false} name="Conservative" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function SentimentPieChart({ data }) {
  const COLORS = ['#00E5A0', '#00D4FF', '#4A5568', '#FBB924', '#FF2D78'];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={90}
          dataKey="value" paddingAngle={3}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} opacity={0.9} />
          ))}
        </Pie>
        <Tooltip {...TOOLTIP_STYLE} formatter={(v, n) => [`${v}%`, n]} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function DemandHBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <defs>
          <linearGradient id="demGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7B2FFF" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} horizontal={false} />
        <XAxis type="number" tick={AXIS_STYLE} axisLine={false} tickLine={false} domain={[0, 100]} />
        <YAxis type="category" dataKey="category" tick={AXIS_STYLE} axisLine={false} tickLine={false} width={80} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Bar dataKey="demand" fill="url(#demGrad)" radius={[0, 4, 4, 0]} name="Demand Index" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ProfitLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <defs>
          <linearGradient id="profGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7B2FFF" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="price" tick={AXIS_STYLE} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
        <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
        <Tooltip {...TOOLTIP_STYLE} formatter={v => [`$${v.toLocaleString()}`, 'Monthly Profit']} labelFormatter={v => `Price: $${v}`} />
        <Line type="monotone" dataKey="profit" stroke="#00D4FF" strokeWidth={2.5}
          dot={(props) => {
            const { cx, cy, payload } = props;
            if (payload.current) return <circle key={`dot-${cx}`} cx={cx} cy={cy} r={6} fill="#00D4FF" stroke="#060912" strokeWidth={2} />;
            return <circle key={`dot-${cx}`} cx={cx} cy={cy} r={3} fill="#7B2FFF" stroke="none" />;
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CompetitorRadarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="metric" tick={{ fill: '#8B9CC8', fontSize: 11 }} />
        <Radar name="Your Product" dataKey="ours" stroke="#00D4FF" fill="rgba(0,212,255,0.18)" strokeWidth={2} />
        <Radar name="TechVault" dataKey="techvault" stroke="#FF2D78" fill="rgba(255,45,120,0.1)" strokeWidth={2} />
        <Radar name="NexaStore" dataKey="nexastore" stroke="#FBB924" fill="rgba(251,185,36,0.1)" strokeWidth={2} />
        <Tooltip {...TOOLTIP_STYLE} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function ProjectionChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="day" tick={AXIS_STYLE} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS_STYLE} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
        <Tooltip {...TOOLTIP_STYLE} formatter={v => [`$${v}K`, 'Revenue']} />
        <Area type="monotone" dataKey="revenue" stroke="#00D4FF" strokeWidth={2.5}
          fill="url(#projGrad)" dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
