import { useState } from 'react';
import { apibaseurl, callApi } from '../lib';
import './JwtDemo.css';

const JwtDemo = () => {

    // ── Generate ──────────────────────────────────────────────────────────
    const [name,     setName]     = useState('');
    const [section,  setSection]  = useState('');
    const [date,     setDate]     = useState('');
    const [token,    setToken]    = useState('');
    const [genError, setGenError] = useState('');

    // ── Extract ───────────────────────────────────────────────────────────
    const [tokenInput, setTokenInput] = useState('');
    const [extracted,  setExtracted]  = useState(null);
    const [extError,   setExtError]   = useState('');

    function generateToken() {
        setGenError(''); setToken('');
        if (!name || !section || !date) { setGenError('All three fields are required.'); return; }
        callApi('POST', apibaseurl + '/authservice/generatetoken',
            { name, section, date }, null,
            (res) => {
                if (res.code === 200) setToken(res.token);
                else setGenError(res.message);
            }
        );
    }

    function extractValues() {
        setExtError(''); setExtracted(null);
        if (!tokenInput.trim()) { setExtError('Please enter a token.'); return; }
        callApi('POST', apibaseurl + '/authservice/validatetoken',
            { token: tokenInput.trim() }, null,
            (res) => {
                if (res.code === 200) setExtracted(res);
                else setExtError(res.message);
            }
        );
    }

    function useThisToken() {
        setTokenInput(token);
        setExtracted(null);
        setExtError('');
    }

    return (
        <div className="jd-wrapper">

            {/* Page title */}
            <div className="jd-page-title">
                <span className="jd-page-icon">🔐</span>
                <div>
                    <h2>JWT Token Lab</h2>
                    <p>Generate a token from 3 values, then decode it back</p>
                </div>
            </div>

            {/* ── CARD ── */}
            <div className="jd-card">

                {/* SECTION 1 — Generate */}
                <div className="jd-section-label">
                    <span className="jd-step">1</span> Generate JWT Token
                </div>

                <div className="jd-fields">
                    <div className="jd-field">
                        <label>Name</label>
                        <input id="inp-name" type="text" placeholder="e.g. Teja Kiran"
                            value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    <div className="jd-field">
                        <label>Section</label>
                        <input id="inp-section" type="text" placeholder="e.g. 913"
                            value={section} onChange={e => setSection(e.target.value)} />
                    </div>
                    <div className="jd-field jd-field-row">
                        <div style={{ flex: 1 }}>
                            <label>Date</label>
                            <input id="inp-date" type="text" placeholder="e.g. 2/6/26"
                                value={date} onChange={e => setDate(e.target.value)} />
                        </div>
                        <button id="btn-generate" className="jd-btn jd-btn-primary"
                            onClick={generateToken}>
                            Generate JWT token
                        </button>
                    </div>
                </div>

                {genError && <div className="jd-error">{genError}</div>}

                {token && (
                    <div className="jd-token-box">
                        <div className="jd-token-text">{token}</div>
                        <button className="jd-use-btn" onClick={useThisToken}
                            title="Use this token below">⬇ Use below</button>
                    </div>
                )}

                {/* Divider */}
                <div className="jd-divider" />

                {/* SECTION 2 — Extract */}
                <div className="jd-section-label">
                    <span className="jd-step">2</span> Extract Values from Token
                </div>

                <div className="jd-field jd-field-row" style={{ marginTop: 0 }}>
                    <div style={{ flex: 1 }}>
                        <input id="inp-token" type="text"
                            placeholder="Paste JWT Token value here"
                            value={tokenInput}
                            onChange={e => { setTokenInput(e.target.value); setExtracted(null); setExtError(''); }} />
                    </div>
                    <button id="btn-extract" className="jd-btn jd-btn-secondary"
                        onClick={extractValues}>
                        Extract values
                    </button>
                </div>

                {extError && (
                    <div className="jd-result-box jd-result-error">
                        <strong>❌ Invalid Token</strong>
                        <div className="jd-result-msg">{extError}</div>
                    </div>
                )}

                {extracted && (
                    <div className="jd-result-box">
                        <div className="jd-result-row">
                            <span>User name :</span>
                            <strong>{extracted.name}</strong>
                        </div>
                        <div className="jd-result-row">
                            <span>Section :</span>
                            <strong>{extracted.section}</strong>
                        </div>
                        <div className="jd-result-row">
                            <span>Date :</span>
                            <strong>{extracted.date}</strong>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default JwtDemo;
