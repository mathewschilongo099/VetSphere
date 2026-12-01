'use client';

import { useCallback, useEffect, useState } from 'react';
import { api, errMsg, post } from './api';
import { Card, Loading, Msg } from './ui';

interface MaintenanceResponse {
  enabled?: boolean;
  message?: string;
  live?: { enabled: boolean; message: string };
  error?: string;
}

const MAX = 800;

export default function MaintenanceTab() {
  const [loading, setLoading] = useState(true);
  const [enabled, setEnabled] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api<MaintenanceResponse>('/api/maintenance');
      if (data.error) {
        setStatus(`❌ ${data.error}`);
      } else {
        setEnabled(Boolean(data.enabled));
        setMessage(data.message || '');
      }
    } catch (e) {
      setStatus(`❌ ${errMsg(e)}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async (turnOn: boolean) => {
    if (turnOn && !message.trim()) {
      setStatus('❌ Type a message to show visitors first.');
      return;
    }
    const question = turnOn
      ? 'Publish this message and hide the whole site from visitors?'
      : 'Turn off the maintenance page and reopen the site?';
    if (!confirm(question)) return;
    setBusy(true);
    setStatus('');
    try {
      const data = await post<{ success?: boolean; error?: string }>('/api/maintenance', {
        enabled: turnOn,
        message,
      });
      if (data.success) {
        setEnabled(turnOn);
        setStatus(
          turnOn
            ? '✅ Published. Visitors will see your message in a minute or two, once the site rebuilds.'
            : '✅ Maintenance page is off. The normal site comes back in a minute or two, once the site rebuilds.'
        );
      } else {
        setStatus(`❌ ${data.error || 'Could not save. Try again.'}`);
      }
    } catch (e) {
      setStatus(`❌ ${errMsg(e)}`);
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loading text="Loading maintenance settings..." />;

  return (
    <div className="space-y-6">
      <Card title="🚧 Maintenance page">
        <div
          className={`rounded-xl px-4 py-3 text-sm font-semibold ${
            enabled ? 'bg-yellow-900/40 text-yellow-300' : 'bg-green-900/30 text-green-300'
          }`}
        >
          {enabled
            ? '🚧 ON: visitors see the "We’re Upgrading" screen instead of the site.'
            : '✅ OFF: the site is open to visitors.'}
        </div>

        <p className="text-xs text-gray-400">
          Type the message visitors should read, then press Publish. This admin dashboard keeps working while the page is on.
        </p>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, MAX))}
          rows={6}
          placeholder="Thank you for visiting VetSphere. We are upgrading the site and will be back soon."
          className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 text-sm"
        />
        <p className="text-[11px] text-gray-500 text-right">
          {message.length}/{MAX}
        </p>

        <button
          onClick={() => save(true)}
          disabled={busy || !message.trim()}
          className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition"
        >
          {busy ? '⏳ Saving...' : enabled ? '📣 Publish new message' : '📣 Publish maintenance page'}
        </button>

        {enabled && (
          <button
            onClick={() => save(false)}
            disabled={busy}
            className="w-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition"
          >
            ✅ Turn off and reopen the site
          </button>
        )}

        <Msg text={status} />
        <p className="text-xs text-gray-500">
          Each change rebuilds the site, so it takes a minute or two to appear. You can follow the rebuild in the Site tab.
        </p>
      </Card>
    </div>
  );
}
