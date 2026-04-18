import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserProfile } from '../context/UserProfileContext';
import './UserProfile.css';

function UserProfile() {
  const { profile, updateProfile, loadSavedProfile, isProfileComplete } = useUserProfile();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    riskTolerance: '',
    investmentHorizon: '',
    monthlyCapacity: '',
    liquidityPreference: '',
    investmentGoal: ''
  });

  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  // load existing profile into form on mount
  useEffect(() => {
    loadSavedProfile();
  }, []);

  useEffect(() => {
    if (profile) {
      setForm({
        riskTolerance: profile.riskTolerance || '',
        investmentHorizon: profile.investmentHorizon || '',
        monthlyCapacity: profile.monthlyCapacity || '',
        liquidityPreference: profile.liquidityPreference || '',
        investmentGoal: profile.investmentGoal || ''
      });
    }
  }, [profile]);

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    // clear error for this field when user starts changing it
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  }

  function validate() {
    const newErrors = {};
    if (!form.riskTolerance) newErrors.riskTolerance = 'Please select your risk tolerance';
    if (!form.investmentHorizon) newErrors.investmentHorizon = 'Please select your investment horizon';
    if (!form.monthlyCapacity || parseFloat(form.monthlyCapacity) < 1000) {
      newErrors.monthlyCapacity = 'Please enter at least PKR 1,000';
    }
    if (!form.liquidityPreference) newErrors.liquidityPreference = 'Please select a liquidity preference';
    if (!form.investmentGoal) newErrors.investmentGoal = 'Please select your investment goal';
    return newErrors;
  }

  function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    updateProfile({
      ...form,
      monthlyCapacity: parseFloat(form.monthlyCapacity)
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const riskOptions = [
    { value: 'conservative', label: 'Conservative', desc: 'I prefer safety over returns. Low risk only.', icon: '🛡️' },
    { value: 'moderate', label: 'Moderate', desc: 'I can handle some risk for better returns.', icon: '⚖️' },
    { value: 'aggressive', label: 'Aggressive', desc: 'I want maximum returns and accept high risk.', icon: '🚀' }
  ];

  const horizonOptions = [
    { value: 'short', label: 'Short Term', desc: '1–2 years' },
    { value: 'medium', label: 'Medium Term', desc: '3–5 years' },
    { value: 'long', label: 'Long Term', desc: '5+ years' }
  ];

  const liquidityOptions = [
    { value: 'easy', label: 'Need Quick Access', desc: 'I may need my money anytime' },
    { value: 'moderate', label: 'Some Flexibility', desc: 'I can wait a few months if needed' },
    { value: 'locked', label: 'Can Lock Funds', desc: "I won't need the money for a while" }
  ];

  const goalOptions = [
    'Wealth building', 'Retirement', 'Emergency fund', 'Specific purchase', 'Passive income'
  ];

  return (
    <div className="profile-page page-fade">
      <div className="page-container">
        <div className="profile-header">
          <h1>My Financial Profile</h1>
          <p className="page-sub">This helps us recommend products that match your situation</p>
        </div>

        {saved && (
          <div className="save-banner">✓ Profile saved! Go to Recommendations to see your matches.</div>
        )}

        <div className="profile-layout">
          <div className="profile-form">

            {/* risk tolerance */}
            <div className="form-section">
              <label className="form-label">Risk Tolerance *</label>
              <p className="form-hint">How comfortable are you with losing some of your investment?</p>
              <div className="option-cards">
                {riskOptions.map(opt => (
                  <button
                    key={opt.value}
                    className={`option-card ${form.riskTolerance === opt.value ? 'selected' : ''}`}
                    onClick={() => handleChange('riskTolerance', opt.value)}
                    type="button"
                  >
                    <span className="opt-icon">{opt.icon}</span>
                    <span className="opt-label">{opt.label}</span>
                    <span className="opt-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
              {errors.riskTolerance && <p className="field-error">{errors.riskTolerance}</p>}
            </div>

            {/* investment horizon */}
            <div className="form-section">
              <label className="form-label">Investment Horizon *</label>
              <p className="form-hint">How long can you keep your money invested?</p>
              <div className="option-cards horizon-cards">
                {horizonOptions.map(opt => (
                  <button
                    key={opt.value}
                    className={`option-card ${form.investmentHorizon === opt.value ? 'selected' : ''}`}
                    onClick={() => handleChange('investmentHorizon', opt.value)}
                    type="button"
                  >
                    <span className="opt-label">{opt.label}</span>
                    <span className="opt-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
              {errors.investmentHorizon && <p className="field-error">{errors.investmentHorizon}</p>}
            </div>

            {/* monthly capacity */}
            <div className="form-section">
              <label className="form-label">Monthly Investment Capacity (PKR) *</label>
              <p className="form-hint">How much can you invest per month? Min: PKR 1,000</p>
              <div className="input-wrap">
                <span className="input-prefix">PKR</span>
                <input
                  type="number"
                  placeholder="e.g. 50,000"
                  value={form.monthlyCapacity}
                  onChange={e => handleChange('monthlyCapacity', e.target.value)}
                  className={`text-input ${errors.monthlyCapacity ? 'input-error' : ''}`}
                  min="1000"
                />
              </div>
              {errors.monthlyCapacity && <p className="field-error">{errors.monthlyCapacity}</p>}
            </div>

            {/* liquidity preference */}
            <div className="form-section">
              <label className="form-label">Liquidity Preference *</label>
              <p className="form-hint">How quickly might you need access to your funds?</p>
              <div className="option-cards horizon-cards">
                {liquidityOptions.map(opt => (
                  <button
                    key={opt.value}
                    className={`option-card ${form.liquidityPreference === opt.value ? 'selected' : ''}`}
                    onClick={() => handleChange('liquidityPreference', opt.value)}
                    type="button"
                  >
                    <span className="opt-label">{opt.label}</span>
                    <span className="opt-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
              {errors.liquidityPreference && <p className="field-error">{errors.liquidityPreference}</p>}
            </div>

            {/* investment goal */}
            <div className="form-section">
              <label className="form-label">Investment Goal *</label>
              <p className="form-hint">What are you mainly investing for?</p>
              <div className="goal-options">
                {goalOptions.map(goal => (
                  <button
                    key={goal}
                    className={`goal-chip ${form.investmentGoal === goal ? 'selected' : ''}`}
                    onClick={() => handleChange('investmentGoal', goal)}
                    type="button"
                  >
                    {goal}
                  </button>
                ))}
              </div>
              {errors.investmentGoal && <p className="field-error">{errors.investmentGoal}</p>}
            </div>

            <button className="btn-primary submit-btn" onClick={handleSubmit}>
              Save Profile
            </button>

            {isProfileComplete() && (
              <button
                className="btn-secondary submit-btn"
                style={{ marginTop: '10px' }}
                onClick={() => navigate('/recommendations')}
              >
                View My Recommendations →
              </button>
            )}
          </div>

          {/* profile summary sidebar */}
          {isProfileComplete() && (
            <aside className="profile-summary card">
              <h3>Current Profile</h3>
              <ul className="summary-list">
                <li><span>Risk</span><strong>{form.riskTolerance}</strong></li>
                <li><span>Horizon</span><strong>{form.investmentHorizon} term</strong></li>
                <li><span>Budget</span><strong>PKR {parseFloat(form.monthlyCapacity || 0).toLocaleString()}/mo</strong></li>
                <li><span>Liquidity</span><strong>{form.liquidityPreference}</strong></li>
                <li><span>Goal</span><strong>{form.investmentGoal}</strong></li>
              </ul>
              <p className="summary-note">Update any field and save to refresh your recommendations.</p>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
