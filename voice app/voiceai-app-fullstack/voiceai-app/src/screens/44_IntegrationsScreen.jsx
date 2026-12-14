import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function IntegrationsScreen() {
  const { preferences, updatePreferences } = useWorkspace()
  const connected = preferences.integrations || {}
  const apps = [
    { k: 'google', name: 'Google Drive', icon: '📁', desc: 'Sync files and attachments', color: '#EFF6FF' },
    { k: 'calendar', name: 'Google Calendar', icon: '📅', desc: 'Sync tasks with calendar', color: '#ECFDF5' },
    { k: 'slack', name: 'Slack', icon: '💬', desc: 'Get task notifications in Slack', color: '#FEF3C7' },
    { k: 'notion', name: 'Notion', icon: '📓', desc: 'Import/export tasks and projects', color: '#F3F4F6' },
    { k: 'trello', name: 'Trello', icon: '📋', desc: 'Sync boards and cards', color: '#EEF0FF' },
    { k: 'github', name: 'GitHub', icon: '💻', desc: 'Link tasks to issues and PRs', color: '#F9FAFB' },
  ]
  return (
    <div>
      <TopBar title="Integrations" />
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
        Connect your favorite tools to supercharge your productivity workflow.
      </p>
      <div className="grid-2">
        {apps.map(app => (
          <div key={app.k} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: app.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{app.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 15 }}>{app.name}</p>
              <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{app.desc}</p>
            </div>
            <button
              onClick={() => updatePreferences({ integrations: { ...connected, [app.k]: !connected[app.k] } })}
              style={{
                padding: '7px 14px',
                borderRadius: 20,
                border: `1.5px solid ${connected[app.k] ? 'var(--success)' : 'var(--primary)'}`,
                background: connected[app.k] ? '#ECFDF5' : 'var(--primary-light)',
                color: connected[app.k] ? 'var(--success)' : 'var(--primary)',
                fontWeight: 700,
                fontSize: 12.5,
                flexShrink: 0,
              }}
            >
              {connected[app.k] ? '✓ Connected' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
