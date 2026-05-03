import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from './Card';

export function BarChartCard({ title, data, xKey, barKey, emptyMessage }: { title: string; data: Array<Record<string, string | number>>; xKey: string; barKey: string; emptyMessage: string }) {
  if (!data.length) {
    return <Card><h3 className="text-lg font-semibold">{title}</h3><p className="mt-4 text-sm text-slate-600">{emptyMessage}</p></Card>;
  }
  return (
    <Card>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
            <XAxis dataKey={xKey} stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Bar dataKey={barKey} fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function LineChartCard({ title, data, emptyMessage }: { title: string; data: Array<{ year: number; count: number }>; emptyMessage: string }) {
  if (!data.length) {
    return <Card><h3 className="text-lg font-semibold">{title}</h3><p className="mt-4 text-sm text-slate-600">{emptyMessage}</p></Card>;
  }
  return (
    <Card>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
            <XAxis dataKey="year" stroke="#64748b" />
            <YAxis stroke="#64748b" allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#0f766e" strokeWidth={3} dot={{ fill: '#0f766e' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
