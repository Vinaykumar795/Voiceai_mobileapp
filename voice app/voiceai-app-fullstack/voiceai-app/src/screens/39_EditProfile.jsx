import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function EditProfile() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useWorkspace()
  const [form, setForm] = useState({
    firstName: profile.firstName || 'John',
    lastName: profile.lastName || 'Doe',
    phone: profile.phone || '+1 (555) 000-1234',
    jobTitle: profile.jobTitle || 'Product Manager',
    company: profile.company || 'Acme Corp',
    bio: profile.bio || '',
  })

  const save = async () => {
    await updateProfile(form)
    navigate('/profile')
  }

  return (
    <div className="form-container">
      <TopBar title="Edit Profile" right={<button onClick={save} className="btn-primary btn-primary-inline">Save</button>} />
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>
            {profile.avatarEmoji || '😊'}
          </div>
        </div>
        <div className="grid-2">
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>First Name</p>
            <input className="input-field" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Last Name</p>
            <input className="input-field" value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Email</p>
            <input className="input-field" value={profile.email} readOnly />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Phone</p>
            <input className="input-field" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Job Title</p>
            <input className="input-field" value={form.jobTitle} onChange={e => setForm(f => ({ ...f, jobTitle: e.target.value }))} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Company</p>
            <input className="input-field" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} />
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Bio</p>
          <textarea className="input-field" style={{ height: 84, resize: 'none', lineHeight: 1.6 }} value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} />
        </div>
        <button className="btn-primary" onClick={save}>Save Changes</button>
      </div>
    </div>
  )
}
